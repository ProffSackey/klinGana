import { getServerSession } from "next-auth";
import type { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = supabaseUrl && supabaseRoleKey ? createClient(supabaseUrl, supabaseRoleKey) : null;

async function getUserRole(userId: string, fallback = "user") {
  if (!supabase) return fallback;

  const { data: profileData, error: profileError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .single();

  if (profileError && profileError.code !== "PGRST116") {
    throw new Error(profileError.message);
  }

  if (profileData?.role) {
    return profileData.role;
  }

  const { data: authUserData, error: authUserError } = await supabase.auth.admin.getUserById(userId);

  if (authUserError) {
    console.warn("Unable to refresh user role:", authUserError.message);
    return fallback;
  }

  const role = authUserData.user?.app_metadata?.role;
  return typeof role === "string" ? role : fallback;
}

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email and password are required");
        }

        if (!supabase) {
          throw new Error("Supabase is not configured. Please set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.");
        }

        const { data, error } = await supabase.auth.signInWithPassword({
          email: credentials.email,
          password: credentials.password,
        });

        if (error || !data?.user) {
          throw new Error(error?.message || "Invalid email or password");
        }

        const user = data.user;
        const name = user.user_metadata?.full_name || user.user_metadata?.name || user.email || "User";

        const role = await getUserRole(user.id, user.app_metadata?.role || "user");

        return {
          id: user.id,
          email: user.email,
          name,
          role,
        };
      },
    }),
  ],
  pages: {
    signIn: "/login",
    error: "/login",
  },
  session: {
    strategy: "jwt",
    maxAge: 24 * 60 * 60,
  },
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      } else if (typeof token.id === "string") {
        token.role = await getUserRole(
          token.id,
          typeof token.role === "string" ? token.role : "user"
        );
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
      }
      return session;
    },
  },
};

export async function auth() {
  return await getServerSession(authOptions);
}

