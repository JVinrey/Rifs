import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import RifaCard from "./RifaCard";

export const dynamic = "force-dynamic";

async function getRifas() {
  const { prisma } = await import("@/lib/prisma");
  return prisma.rifa.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      _count: {
        select: { numeros: { where: { estado: { not: "LIBRE" } } } },
      },
    },
  });
}

async function LogoutButton() {
  async function logout() {
    "use server";
    const { cookies } = await import("next/headers");
    const cookieStore = await cookies();
    cookieStore.set("auth-token", "", { maxAge: 0 });
    redirect("/admin/login");
  }

  return (
    <form action={logout}>
      <button
        type="submit"
        className="rounded-xl border border-slate-800 bg-slate-900/80 px-3.5 py-2 text-xs font-semibold text-slate-300 transition hover:bg-slate-800 hover:text-white"
      >
        Cerrar sesión
      </button>
    </form>
  );
}

export default async function AdminDashboard() {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const rifas = await getRifas();

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
            Administración Central
          </span>
          <h1 className="mt-1 text-2xl font-black text-white sm:text-3xl">
            Tus Rifas y Sorteos
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/nueva"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-indigo-600/30 transition hover:opacity-95"
          >
            <span>+</span>
            <span>Nueva Rifa</span>
          </Link>
          <LogoutButton />
        </div>
      </header>

      {rifas.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-800 bg-slate-900/30 p-12 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-800/60 text-3xl">
            📋
          </div>
          <h2 className="text-lg font-bold text-white">No tienes rifas creadas</h2>
          <p className="mx-auto mt-2 max-w-sm text-xs text-slate-400">
            Comienza creando tu primer sorteo con los números y premio que quieras.
          </p>
          <Link
            href="/admin/nueva"
            className="mt-5 inline-block rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-500"
          >
            Crear primera rifa
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {rifas.map((rifa) => (
            <RifaCard key={rifa.id} rifa={rifa} />
          ))}
        </div>
      )}
    </main>
  );
}
