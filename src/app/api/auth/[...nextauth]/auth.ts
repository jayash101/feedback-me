import { NextAuthOptions } from "next-auth";

import bcrypt from "bcrypt";
import connectDB from "@/lib/db";
import UserModel from "@/model/user.model";
import Credentials from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    Credentials({
      id: "credentials",
      name: "Credentials",
      credentials: {
        // username: {
        //   type: "text",
        //   label: "Username",
        // },
        email: {
          type: "text",
          label: "Email",
          placeholder: "name@example.com",
        },
        password: {
          type: "password",
          label: "Password",
        },
      },

      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) {
          throw new Error("Missing credentials");
        }

        try {
          await connectDB();

          const user = await UserModel.findOne({
            email: credentials.email,
          });

          if (!user) {
            throw new Error("Invalid credentials.");
          }

          if (!user.isVerified) {
            throw new Error("Please verify your account before login");
          }

          if (
            typeof credentials.password !== "string" ||
            typeof user.password !== "string"
          ) {
            throw new Error("Invalid password format.");
          }

          const isPasswordCorrect = await bcrypt.compare(
            credentials.password,
            user.password
          );

          if (!isPasswordCorrect) {
            throw new Error("Incorrect password");
          }

          return {
            id: user._id!.toString(),
            _id: user._id!.toString(),
            email: user.email,
            username: user.username,
            isVerified: user.isVerified,
            isAcceptingMessages: user.isAcceptingMessage,
          };
        } catch (error) {
          throw new Error(error instanceof Error ? error.message : "");
        }
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token._id = user._id?.toString();
        token.isVerified = user.isVerified;
        token.isAcceptingMessages = user.isAcceptingMessages;
        token.username = user.username;
      }
      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user._id = token._id as string;
        session.user.isVerified = token.isVerified as boolean;
        session.user.isAcceptingMessages = token.isAcceptingMessages as boolean;
        session.user.username = token.username as string;
      }
      return session;
    },
  },

  pages: {
    signIn: "/login",
    error: "/login",
  },

  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
  },

  secret: process.env.AUTH_SECRET,
};
