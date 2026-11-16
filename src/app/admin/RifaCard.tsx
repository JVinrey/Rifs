"use client";

import { useState } from "react";
import Link from "next/link";

interface Rifa {
  id: string;
  nombre: string;
  descripcion: string | null;
  premio: string;
  imagenPremio: string | null;
  cantidad: number;
  precio: number | null;
  estado: "ACTIVA" | "FINALIZADA";
  _count: { numeros: number };
}

export default function RifaCard({ rifa }: { rifa: Rifa }) {
  const [copied, setCopied] = useState(false);
  const ocupados = rifa._count.numeros;
  const porcentaje = Math.round((ocupados / rifa.cantidad) * 100);

  function copyPublicLink() {
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const publicUrl = `${origin}/r/${rifa.id}`;
    navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="group relative flex flex-col justify-between gap-4 rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 shadow-lg backdrop-blur-sm transition hover:border-slate-700 hover:bg-slate-900 sm:flex-row sm:items-center">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition">
            {rifa.nombre}
          </h3>
          <span
            className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
              rifa.estado === "ACTIVA"
                ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                : "border border-slate-700 bg-slate-800 text-slate-400"
            }`}
          >
            {rifa.estado}
          </span>
        </div>

        <p className="text-xs text-slate-400">
          🏆 Premio: <span className="font-semibold text-amber-400">{rifa.premio}</span>
        </p>

        <div className="pt-2 flex items-center gap-3 text-xs text-slate-400">
          <span>
            Números: <strong className="text-white">{ocupados}</strong> de {rifa.cantidad} ({porcentaje}%)
          </span>
          <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full bg-indigo-500"
              style={{ width: `${porcentaje}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-2 sm:pt-0 border-t border-slate-800/80 sm:border-0">
        <button
          type="button"
          onClick={copyPublicLink}
          className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs font-bold text-emerald-400 hover:bg-emerald-500/20 active:scale-95 transition"
        >
          {copied ? "✓ ¡Enlace copiado!" : "📋 Copiar Link Único"}
        </button>
        <Link
          href={`/admin/rifa/${rifa.id}/editar`}
          className="rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:border-slate-700"
        >
          ✏️ Editar
        </Link>
        <a
          href={`/r/${rifa.id}`}
          target="_blank"
          rel="noreferrer"
          className="rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs font-semibold text-slate-400 hover:text-white"
        >
          Ver ↗
        </a>
        <Link
          href={`/admin/rifa/${rifa.id}`}
          className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-indigo-600/30 hover:bg-indigo-500"
        >
          Gestionar números →
        </Link>
      </div>
    </div>
  );
}
