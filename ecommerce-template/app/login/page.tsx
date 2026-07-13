"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function LoginPage() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/cuenta";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [magicLinkEmail, setMagicLinkEmail] = useState("");
  const [magicLinkSent, setMagicLinkSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<"password" | "magic" | null>(null);

  async function handlePasswordLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading("password");

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl,
    });

    setLoading(null);

    if (res?.error) {
      setError("Correo o contraseña incorrectos.");
      return;
    }
    window.location.href = res?.url ?? callbackUrl;
  }

  async function handleMagicLink(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading("magic");
    await signIn("email", { email: magicLinkEmail, redirect: false, callbackUrl });
    setLoading(null);
    setMagicLinkSent(true);
  }

  return (
    <div className="container-content flex min-h-[70vh] items-center justify-center py-16">
      <div className="w-full max-w-sm">
        <h1 className="font-display text-3xl">Inicia sesión</h1>
        <p className="mt-2 text-sm text-ink/60">
          Elige cómo quieres entrar a tu cuenta.
        </p>

        {/* Google */}
        <button
          onClick={() => signIn("google", { callbackUrl })}
          className="mt-8 flex w-full items-center justify-center gap-2 rounded-sm border border-line py-3 text-sm font-medium text-ink transition hover:border-ink/40"
        >
          Continuar con Google
        </button>

        <div className="my-8 flex items-center gap-4">
          <div className="h-px flex-1 bg-line" />
          <span className="text-xs uppercase tracking-wide text-ink/40">
            o con tu correo
          </span>
          <div className="h-px flex-1 bg-line" />
        </div>

        {/* Correo + contraseña */}
        <form onSubmit={handlePasswordLogin} className="space-y-3">
          <input
            required
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-sm border border-line px-4 py-3 text-sm"
          />
          <input
            required
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-sm border border-line px-4 py-3 text-sm"
          />
          {error && <p className="text-xs text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={loading === "password"}
            className="w-full rounded-sm bg-brand py-3 text-sm font-medium text-white transition hover:bg-brand-dark disabled:opacity-60"
          >
            {loading === "password" ? "Entrando…" : "Entrar con contraseña"}
          </button>
        </form>

        <p className="mt-4 text-center text-xs text-ink/50">
          ¿No tienes cuenta?{" "}
          <Link href="/registro" className="text-ink underline">
            Regístrate
          </Link>
        </p>

        <div className="my-8 flex items-center gap-4">
          <div className="h-px flex-1 bg-line" />
          <span className="text-xs uppercase tracking-wide text-ink/40">
            o sin contraseña
          </span>
          <div className="h-px flex-1 bg-line" />
        </div>

        {/* Enlace mágico */}
        {magicLinkSent ? (
          <p className="rounded-sm border border-line p-4 text-sm text-ink/70">
            Te enviamos un enlace a <strong>{magicLinkEmail}</strong>. Ábrelo
            desde ese mismo correo para iniciar sesión.
          </p>
        ) : (
          <form onSubmit={handleMagicLink} className="space-y-3">
            <input
              required
              type="email"
              placeholder="Correo electrónico"
              value={magicLinkEmail}
              onChange={(e) => setMagicLinkEmail(e.target.value)}
              className="w-full rounded-sm border border-line px-4 py-3 text-sm"
            />
            <button
              type="submit"
              disabled={loading === "magic"}
              className="w-full rounded-sm border border-ink py-3 text-sm font-medium text-ink transition hover:bg-ink hover:text-paper disabled:opacity-60"
            >
              {loading === "magic" ? "Enviando…" : "Enviarme un enlace"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
