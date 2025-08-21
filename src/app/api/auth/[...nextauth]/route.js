import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import pool from '@/lib/db' 

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        console.log("Authorize called with:", { email: credentials?.email });
        if (!credentials?.email || !credentials?.password) {
          console.log("Missing credentials");
          return null;
        }
        try {
          const [rows] = await pool.execute(
            "SELECT * FROM users WHERE email = ?", 
            [credentials.email]
          );
          if (!rows || rows.length === 0) {
            console.log("User not found");
            return null;
          }
          const isValidPassword = await bcrypt.compare(
            credentials.password,
            rows[0].password
          );
          if (!isValidPassword) {
            console.log("Invalid password");
            return null;
          }
          return {
            id: rows[0].id.toString(),
            email: rows[0].email,
            name: `${rows[0].first_name || ''} ${rows[0].last_name || ''}`.trim(),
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

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
