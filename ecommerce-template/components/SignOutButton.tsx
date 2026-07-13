"use client";

import { signOut } from "next-auth/react";

export default function SignOutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/" })}
      className="rounded-sm border border-ink px-4 py-2 text-sm text-ink transition hover:bg-ink hover:text-paper"
    >
      Cerrar sesión
    </button>
  );
}
