import { NextResponse } from "next/server";

function hasValue(value: string | undefined) {
  return Boolean(value && value.trim());
}

export async function GET() {
  const nextAuthUrl = process.env.NEXTAUTH_URL || "";
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";

  return NextResponse.json({
    nextAuthUrl,
    nextAuthUrlMatchesProduction: nextAuthUrl === "https://klin-gana.vercel.app",
    hasNextAuthSecret: hasValue(process.env.NEXTAUTH_SECRET),
    hasSupabaseUrl: hasValue(process.env.NEXT_PUBLIC_SUPABASE_URL),
    supabaseUrlLooksValid: supabaseUrl.startsWith("https://") && supabaseUrl.includes(".supabase.co"),
    hasSupabaseAnonKey: hasValue(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
    hasSupabaseServiceRoleKey: hasValue(process.env.SUPABASE_SERVICE_ROLE_KEY),
  });
}
