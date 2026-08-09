#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { createClient } = require('@supabase/supabase-js');

function loadEnvFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    content.split(/\r?\n/).forEach((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) return;
      const eq = trimmed.indexOf('=');
      if (eq === -1) return;
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      if (val.startsWith("'") && val.endsWith("'")) val = val.slice(1, -1);
      if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1);
      if (!(key in process.env)) process.env[key] = val;
    });
  } catch (err) {
    // ignore missing file
  }
}

// Try to load .env.local and .env if present
loadEnvFile(path.resolve(process.cwd(), '.env.local'));
loadEnvFile(path.resolve(process.cwd(), '.env'));

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || process.env.SUPABASE_API_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('Missing Supabase URL or service role key. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in your environment or .env.local');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function question(prompt, hidden = false) {
  if (!hidden) return new Promise((res) => rl.question(prompt, (ans) => res(ans.trim())));

  return new Promise((resolve) => {
    const stdin = process.openStdin();
    process.stdin.on('data', (char) => {
      char = char + '';
      switch (char) {
        case '\n':
        case '\r':
        case '\u0004':
          process.stdout.write('\n');
          break;
        default:
          process.stdout.write('*');
          break;
      }
    });
    rl.question(prompt, (value) => {
      process.stdin.removeAllListeners('data');
      resolve(value.trim());
    });
  });
}

(async () => {
  try {
    console.log('Create an admin user for KlinGhana (Supabase)');
    const name = await question('Admin full name: ');
    const email = await question('Admin email: ');
    let password = await question('Password (min 6 chars): ', true);

    if (!name || !email) {
      console.error('\nName and email are required.');
      process.exit(1);
    }

    if (!password) {
      // ask again if empty
      password = await question('\nPassword (min 6 chars): ', true);
    }

    if (!password || password.length < 6) {
      console.error('\nPassword must be at least 6 characters.');
      process.exit(1);
    }

    process.stdout.write('\nCreating admin user...\n');

    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { full_name: name },
      email_confirm: true,
    });

    if (error) {
      console.error('Failed to create user:', error.message || error);
      process.exit(1);
    }

    const user = data.user || data;

    const { error: metadataError } = await supabase.auth.admin.updateUserById(user.id, {
      app_metadata: { role: 'admin' },
    });

    if (metadataError) {
      console.error('Failed to assign admin role:', metadataError.message || metadataError);
      await supabase.auth.admin.deleteUser(user.id).catch(() => null);
      process.exit(1);
    }

    const { error: profileError } = await supabase.from('profiles').upsert({
      id: user.id,
      full_name: name,
      role: 'admin',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });

    if (profileError) {
      console.error('Failed to create admin profile:', profileError.message || profileError);
      await supabase.auth.admin.deleteUser(user.id).catch(() => null);
      process.exit(1);
    }

    console.log('\nAdmin user created successfully:');
    console.log('  id:   ', user.id);
    console.log('  email:', user.email);
    console.log('  name: ', name);
    rl.close();
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    rl.close();
    process.exit(1);
  }
})();
