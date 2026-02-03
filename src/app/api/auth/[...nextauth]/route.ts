import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";

export const authOptions = NextAuth({
  providers: [
    // Credentials Provider
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) return null;

        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
        });

        if (!user || !user.password) return null;

        const isValid = await bcrypt.compare(credentials.password, user.password);
        if (!isValid) return null;

        return { id: user.id, name: user.name, email: user.email };
      },
    }),

    // Google Provider
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],

  callbacks: {
    // إضافة الـ id في الـ JWT
    async jwt({ token, user }) {
      if (user) token.sub = user.id;
      return token;
    },

    // إضافة الـ id في session
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub!;
      }
      return session;
    },

    // عند تسجيل الدخول عبر Google
    async signIn({ user, account, profile }) {
      if (account?.provider === "google" && profile?.email) {
        // البحث عن المستخدم
        const existingUser = await prisma.user.findUnique({
          where: { email: profile.email },
        });

        // إذا لم يوجد، إنشاء مستخدم جديد
        if (!existingUser) {
          await prisma.user.create({
            data: {
              email: profile.email,
              name: profile.name ?? undefined,
              image: user.image ?? undefined,
              provider: "google",
            },
          });
        }
      }
      return true;
    }

  },

  session: {
    strategy: "jwt",
  },

  adapter: undefined,
  debug: true,
});

export { authOptions as GET, authOptions as POST };
