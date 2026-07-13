import { NextAuthOptions } from "next-auth";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import GoogleProvider from "next-auth/providers/google";
import EmailProvider from "next-auth/providers/email";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),

  // El proveedor de credenciales obliga a usar sesiones JWT
  // (NextAuth no soporta sesiones de base de datos junto con
  // Credentials). El adaptador de Prisma se sigue usando para
  // guardar usuarios, cuentas de Google y tokens de enlace mágico.
  session: {
    strategy: "jwt",
  },

  pages: {
    signIn: "/login",
    verifyRequest: "/login/revisa-tu-correo",
  },

  providers: [
    // --- Inicio de sesión con Google ---
    // Crea credenciales en https://console.cloud.google.com/apis/credentials
    // URI de redirección autorizada: {TU_DOMINIO}/api/auth/callback/google
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),

    // --- Enlace mágico por correo (sin contraseña) ---
    // Requiere un servidor SMTP (Resend, Postmark, Gmail, etc.)
    // configurado en las variables EMAIL_SERVER y EMAIL_FROM.
    EmailProvider({
      server: process.env.EMAIL_SERVER,
      from: process.env.EMAIL_FROM,
    }),

    // --- Correo + contraseña ---
    CredentialsProvider({
      id: "credentials",
      name: "Correo y contraseña",
      credentials: {
        email: { label: "Correo", type: "email" },
        password: { label: "Contraseña", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Ingresa tu correo y tu contraseña.");
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
        });

        // No revelamos si fue el correo o la contraseña lo que falló,
        // por seguridad.
        if (!user || !user.password) {
          throw new Error("Correo o contraseña incorrectos.");
        }

        const passwordMatches = await bcrypt.compare(
          credentials.password,
          user.password
        );

        if (!passwordMatches) {
          throw new Error("Correo o contraseña incorrectos.");
        }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
        };
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },
};
