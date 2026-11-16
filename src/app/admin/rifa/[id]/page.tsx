"use client";

import { useEffect, useState, useCallback, use } from "react";
import Link from "next/link";

interface Numero {
  id: string;
  numero: number;
  nombre: string | null;
  apellido: string | null;
  telefono: string | null;
  estado: "LIBRE" | "RESERVADO" | "PAGADO";
}

interface Rifa {
  id: string;
  nombre: string;
  descripcion: string | null;
  premio: string;
  cantidad: number;
  precio: number | null;
  estado: "ACTIVA" | "FINALIZADA";
  numeros: Numero[];
}

export default function AdminRifaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [rifa, setRifa] = useState<Rifa | null>(null);
  const [selected, setSelected] = useState<Numero | null>(null);
  const [form, setForm] = useState({
    nombre: "",
    apellido: "",
    telefono: "",
    estado: "RESERVADO" as "RESERVADO" | "PAGADO",
  });
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<"TODOS" | "LIBRE" | "RESERVADO" | "PAGADO">("TODOS");
  const [search, setSearch] = useState("");

  const fetchRifa = useCallback(async () => {
    const res = await fetch(`/api/rifas/${id}`);
    if (res.ok) setRifa(await res.json());
  }, [id]);

  useEffect(() => {
    fetchRifa();
  }, [fetchRifa]);

  function handleSelect(numero: Numero) {
    setSelected(numero);
    if (numero.estado !== "LIBRE") {
      setForm({
        nombre: numero.nombre || "",
        apellido: numero.apellido || "",
        telefono: numero.telefono || "",
        estado: numero.estado as "RESERVADO" | "PAGADO",
      });
    } else {
      setForm({ nombre: "", apellido: "", telefono: "", estado: "RESERVADO" });
    }
  }

  async function handleAssign(e: React.FormEvent) {
    e.preventDefault();
    if (!selected) return;
    setLoading(true);

    const res = await fetch(`/api/rifas/${id}/numeros`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ numero: selected.numero, ...form }),
    });

    if (res.ok) {
      const updated = await res.json();
      setRifa(updated);
      setSelected(null);
    }
    setLoading(false);
  }

  async function handleFree() {
    if (!selected) return;
    setLoading(true);

    const res = await fetch(`/api/rifas/${id}/numeros`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ numero: selected.numero, estado: "LIBRE" }),
    });

    if (res.ok) {
      const updated = await res.json();
      setRifa(updated);
      setSelected(null);
    }
    setLoading(false);
  }

  if (!rifa) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 px-5 py-3 shadow-lg">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex h-3 w-3 rounded-full bg-indigo-500"></span>
          </span>
          <span className="text-sm font-medium text-slate-300">Cargando tablero...</span>
        </div>
      </div>
    );
  }

  const filteredNumeros = rifa.numeros.filter((n) => {
    if (filter !== "TODOS" && n.estado !== filter) return false;
    if (search) {
      const q = search.toLowerCase();
      return (
        String(n.numero).includes(q) ||
        n.nombre?.toLowerCase().includes(q) ||
        n.apellido?.toLowerCase().includes(q) ||
        n.telefono?.includes(q)
      );
    }
    return true;
  });

  const libresCount = rifa.numeros.filter((n) => n.estado === "LIBRE").length;
  const reservadosCount = rifa.numeros.filter((n) => n.estado === "RESERVADO").length;
  const pagadosCount = rifa.numeros.filter((n) => n.estado === "PAGADO").length;
  const numDigits = String(rifa.cantidad).length;

  return (
    <main className="mx-auto max-w-6xl px-3 py-6 sm:px-6 sm:py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/admin"
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/80 px-3.5 py-1.5 text-xs font-semibold text-slate-300 transition hover:border-slate-700 hover:bg-slate-800 hover:text-white"
        >
          <span>←</span>
          <span>Volver al panel</span>
        </Link>

        <a
          href={`/rifa/${rifa.id}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-semibold text-indigo-300 transition hover:bg-indigo-500/20"
        >
          <span>👁️ Ver vista pública</span>
          <span>↗</span>
        </a>
      </div>

      {/* Header Info */}
      <section className="mb-6 rounded-3xl border border-slate-800 bg-slate-900/60 p-5 sm:p-7 shadow-xl backdrop-blur-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-indigo-500/20 bg-indigo-500/10 px-2 py-0.5 text-xs font-semibold text-indigo-400">
              Administración de Cupos
            </span>
            <h1 className="mt-2 text-2xl font-black text-white sm:text-3xl">
              {rifa.nombre}
            </h1>
            <p className="mt-1 text-sm font-semibold text-amber-400">
              🏆 Premio: {rifa.premio}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-xl border border-slate-800 bg-slate-950 px-4 py-2 text-xs font-medium text-slate-400">
              Total: <strong className="text-white">{rifa.cantidad}</strong> números
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-3 gap-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3 sm:p-4 text-center">
            <span className="block text-2xl font-black text-slate-200 sm:text-3xl">{libresCount}</span>
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Disponibles</span>
          </div>
          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/10 p-3 sm:p-4 text-center">
            <span className="block text-2xl font-black text-amber-400 sm:text-3xl">{reservadosCount}</span>
            <span className="text-[11px] font-semibold text-amber-300 uppercase tracking-wider">Apartados</span>
          </div>
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-3 sm:p-4 text-center">
            <span className="block text-2xl font-black text-emerald-400 sm:text-3xl">{pagadosCount}</span>
            <span className="text-[11px] font-semibold text-emerald-300 uppercase tracking-wider">Confirmados</span>
          </div>
        </div>
      </section>

      {/* Control bar: search & filters */}
      <section className="sticky top-[61px] z-30 mb-6 rounded-2xl border border-slate-800/90 bg-slate-950/80 p-3 sm:p-4 shadow-xl backdrop-blur-md">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Buscar por número, nombre, apellido o teléfono..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-800 bg-slate-900/90 px-3.5 py-2 text-xs font-medium text-white placeholder-slate-500 transition focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {(["TODOS", "LIBRE", "RESERVADO", "PAGADO"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  filter === f
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                    : "border border-slate-800 bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                }`}
              >
                {f === "TODOS" ? "Todos" : f === "LIBRE" ? "Disponibles" : f === "RESERVADO" ? "Apartados" : "Pagados"}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Numbers Grid */}
      <section className="rounded-3xl border border-slate-800 bg-slate-900/60 p-3 sm:p-6 shadow-xl backdrop-blur-sm">
        {filteredNumeros.length === 0 ? (
          <div className="py-12 text-center text-slate-500 text-sm">
            No se encontraron números con ese criterio de búsqueda.
          </div>
        ) : (
          <div className="grid grid-cols-5 gap-1.5 xs:grid-cols-8 sm:grid-cols-10 md:grid-cols-10">
            {filteredNumeros.map((n) => {
              const numeroDisplay = n.numero;
              const isSelected = selected?.id === n.id;

              let style = "border-slate-700 bg-slate-800/90 text-white hover:border-indigo-400 hover:bg-slate-700";
              let lineThrough = "";

              if (n.estado === "RESERVADO") {
                style = "border-amber-500/50 bg-amber-500/20 text-amber-200 hover:bg-amber-500/30";
                lineThrough = "line-through decoration-amber-400 decoration-2";
              } else if (n.estado === "PAGADO") {
                style = "border-red-500/50 bg-red-950/40 text-red-300 hover:bg-red-900/40";
                lineThrough = "line-through decoration-red-500 decoration-2";
              }

              return (
                <button
                  key={n.id}
                  onClick={() => handleSelect(n)}
                  className={`group relative flex aspect-square sm:aspect-auto sm:h-12 cursor-pointer flex-col items-center justify-center rounded-lg border p-1 text-sm sm:text-base font-extrabold transition duration-150 active:scale-95 ${style} ${
                    isSelected ? "ring-2 ring-indigo-400 ring-offset-2 ring-offset-slate-950 scale-105 z-10" : ""
                  }`}
                >
                  <span className={lineThrough}>{numeroDisplay}</span>
                  {n.nombre && (
                    <span className="truncate max-w-[95%] text-[9px] font-medium opacity-90 text-slate-300">
                      {n.nombre}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Edit Drawer / Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-0 sm:p-4">
          <div className="w-full max-w-lg rounded-t-3xl sm:rounded-3xl border border-slate-800 bg-slate-950 p-6 shadow-2xl animate-in fade-in slide-in-from-bottom duration-200">
            <div className="mb-5 flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-400">
                  Modificar Asignación
                </span>
                <h3 className="text-xl font-black text-white">
                  Número #{selected.numero}
                </h3>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-800 text-slate-400 hover:bg-slate-900 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAssign} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    Nombre *
                  </label>
                  <input
                    value={form.nombre}
                    onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                    required
                    placeholder="Ej. Juan"
                    className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2.5 text-xs font-medium text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    Apellido *
                  </label>
                  <input
                    value={form.apellido}
                    onChange={(e) => setForm({ ...form, apellido: e.target.value })}
                    required
                    placeholder="Ej. Pérez"
                    className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2.5 text-xs font-medium text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-300">
                  Teléfono / WhatsApp
                </label>
                <input
                  value={form.telefono}
                  onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                  placeholder="Ej. +54 9 11 1234-5678"
                  className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2.5 text-xs font-medium text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-300">
                  Estado de pago
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, estado: "RESERVADO" })}
                    className={`rounded-xl border p-3 text-xs font-bold transition ${
                      form.estado === "RESERVADO"
                        ? "border-amber-500 bg-amber-500/20 text-amber-300 shadow-md"
                        : "border-slate-800 bg-slate-900 text-slate-400 hover:bg-slate-850"
                    }`}
                  >
                    🟡 Apartado / Pendiente
                  </button>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, estado: "PAGADO" })}
                    className={`rounded-xl border p-3 text-xs font-bold transition ${
                      form.estado === "PAGADO"
                        ? "border-emerald-500 bg-emerald-600 text-white shadow-md"
                        : "border-slate-800 bg-slate-900 text-slate-400 hover:bg-slate-850"
                    }`}
                  >
                    🟢 Pagado / Confirmado
                  </button>
                </div>
              </div>

              <div className="flex gap-3 pt-3 border-t border-slate-800/80">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 py-3 text-xs font-bold text-white shadow-lg shadow-indigo-600/30 transition hover:opacity-95 disabled:opacity-50"
                >
                  {loading ? "Guardando..." : "Guardar número"}
                </button>

                {selected.estado !== "LIBRE" && (
                  <button
                    type="button"
                    onClick={handleFree}
                    disabled={loading}
                    className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs font-bold text-red-400 transition hover:bg-red-500/20 disabled:opacity-50"
                  >
                    Liberar
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
