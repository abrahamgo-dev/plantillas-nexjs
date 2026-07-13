import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import SignOutButton from "@/components/SignOutButton";

export default async function AccountPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login?callbackUrl=/cuenta");
  }

  return (
    <div className="container-content py-16">
      <h1 className="font-display text-3xl">Tu cuenta</h1>

      <div className="mt-8 max-w-md rounded-sm border border-line p-6">
        <p className="text-sm text-ink/60">Sesión iniciada como</p>
        <p className="mt-1 text-sm text-ink">{session.user?.email}</p>
        {session.user?.name && (
          <p className="text-sm text-ink/60">{session.user.name}</p>
        )}

        <div className="mt-6">
          <SignOutButton />
        </div>
      </div>

      <p className="mt-6 max-w-md text-xs text-ink/40">
        Esta página es un punto de partida: aquí es donde normalmente
        mostrarías el historial de pedidos, direcciones guardadas, o datos
        del perfil del cliente.
      </p>
    </div>
  );
}
