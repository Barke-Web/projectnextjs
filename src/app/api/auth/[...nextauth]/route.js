import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import { db } from '@/lib/db' 

const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          console.log("Missing credentials");
          return null;
        }
        try {
          const user = await db.query(
            "SELECT * FROM users WHERE email = ?", 
            [credentials.email]
          );
          if (!user || user.length === 0) {
            console.log("User not found");
            return null;
          }
          const isValidPassword = await bcrypt.compare(
            credentials.password,
            user[0].password
          );
          if (!isValidPassword) {
            console.log("Invalid password");
            return null;
          }
          return {
            id: user[0].id.toString(),
            email: user[0].email,
            name: user[0].name,
          };
        } catch (error) {
          console.error("Auth error:", error);
          return null;
        }
      }
    })
  ],
  session: { strategy: 'jwt' },
  jwt: { maxAge: 30 * 24 * 60 * 60 },
  pages: { signIn: '/login' },
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.id = user.id
      return token
    },
    async session({ session, token }) {
      if (token) session.user.id = token.id
      return session
    },
  },
}

// App Router expects named exports for HTTP methods
export const { GET, POST } = NextAuth(authOptions)
