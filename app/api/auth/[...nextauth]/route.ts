import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

// Demo users for testing (remove when using real Supabase)
const DEMO_USERS = [
  {
    id: "1",
    name: "John Collector",
    email: "user@example.com",
    password: "password123",
    role: "user",
  },
  {
    id: "2",
    name: "Admin Manager",
    email: "admin@example.com",
    password: "admin123",
    role: "admin",
  },
];

const handler = NextAuth({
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

        const user = DEMO_USERS.find(u => u.email === credentials.email);
        
        if (!user) {
          throw new Error("Invalid email or password");
        }

        if (user.password !== credentials.password) {
          throw new Error("Invalid email or password");
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        };
      },
    }),
  ],
  pages: {
    signIn: "/login",
    error: "/login",
  },
  session: {
    strategy: "jwt" as const,
    maxAge: 24 * 60 * 60,
  },
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async jwt({ token, user }: { token: any; user: any }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }: { session: any; token: any }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
      }
      return session;
    },
  },
});

export { handler as GET, handler as POST };
