import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },

      async authorize(credentials) {
        console.log("inside authorize");
        const user_email = credentials.email;
        const user_password = credentials.password;

        console.log(user_email);
        console.log(user_password);

        if (user_email === "" || user_password === "") {
          return null;
        }

        if (user_email === "abhishek" && user_password === "123") {
          return {
            id: "1",
            email: user_email,
            role: "user",
          };
        } else {
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.email = user.email;
        token.id = user.id;
      }

      return token;
    },

    async session({ session, token }) {
      if (session) {
        session.user.id = token.id as string;
        session.user.email = token.email as string;
      }

      return session;
    },
  },
});
