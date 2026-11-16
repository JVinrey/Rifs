"use client";

import { useState } from "react";

interface Numero {
  id: string;
  numero: number;
  estado: "LIBRE" | "RESERVADO" | "PAGADO";
}

interface Rifa {
  id: string;
  nombre: string;
  descripcion: string | null;
  premio: string;
  imagenPremio: string | null;
  cantidad: number;
  precio: number | null;
  numeros: Numero[];
}

export default function RifaPublicView({ rifa }: { rifa: Rifa }) {
  const [selectedNums, setSelectedNums] = useState<number[]>([]);

  function toggleNumber(num: number, estado: string) {
    if (estado !== "LIBRE") return;
    setSelectedNums((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num].sort((a, b) => a - b)
    );
  }

  const libres = rifa.numeros.filter((n) => n.estado === "LIBRE").length;
  const ocupados = rifa.numeros.filter((n) => n.estado !== "LIBRE").length;
  const porcentaje = Math.round((ocupados / rifa.cantidad) * 100);

  const whatsappNumber = "593969635079";
  const totalPagar = rifa.precio ? (selectedNums.length * rifa.precio).toFixed(2) : null;
  const listaNumerosTexto = selectedNums.join(", ");

  const whatsappMessage = encodeURIComponent(
    `¡Hola! 👋 Quiero apartar ${selectedNums.length} número(s) para la rifa "${rifa.nombre}":\n\n` +
      `🎟️ Mis números: [ ${listaNumerosTexto} ]\n` +
      (totalPagar ? `💰 Total a pagar: $${totalPagar}\n\n` : "\n") +
      `¿Me confirmas si me los reservas? ¡Gracias!`
  );

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <main className="mx-auto max-w-4xl px-2 py-4 pb-40 sm:px-6 sm:py-8">
      {/* Encabezado Aislado Oficial: Sin links a otras páginas ni al Admin */}
      <header className="mb-4 flex items-center justify-between border-b border-slate-900 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 text-sm shadow">
            🎟️
          </span>
          <span className="text-xs font-bold tracking-tight text-slate-300">
            Tablero Oficial del Sorteo
          </span>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
          </span>
          En vivo
        </div>
      </header>

      {/* Cartel Principal / Afiche con Imagen Fusionada */}
      <section className="relative mb-5 overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-950 p-4 sm:p-7 shadow-2xl backdrop-blur-sm">
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center">
          {rifa.imagenPremio && (
            <div className="relative w-full max-w-xs shrink-0 flex items-center justify-center">
              <img
                src={rifa.imagenPremio}
                alt={rifa.premio}
                className="w-full max-h-72 sm:max-h-96 object-contain rounded-2xl drop-shadow-[0_15px_25px_rgba(0,0,0,0.8)] [mask-image:radial-gradient(ellipse_at_center,black_75%,transparent_100%)]"
              />
            </div>
          )}

          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-2xl font-black tracking-tight text-white sm:text-4xl">
              {rifa.nombre}
            </h1>

            {/* Premio Destacado */}
            <div className="my-3 rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-amber-500/20 to-amber-500/10 p-3 sm:p-4 shadow-inner">
              <span className="block text-[11px] font-extrabold uppercase tracking-widest text-amber-300">
                Gran Premio
              </span>
              <p className="mt-0.5 text-lg font-black text-amber-300 sm:text-2xl">
                🏆 {rifa.premio}
              </p>
            </div>

            {rifa.descripcion && (
              <p className="mb-3 max-w-lg text-xs sm:text-sm text-slate-300 leading-relaxed">
                {rifa.descripcion}
              </p>
            )}

            {/* Precio por número */}
            {rifa.precio && (
              <div className="inline-block rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-1.5">
                <span className="text-xs font-semibold text-emerald-300">Valor del boleto: </span>
                <span className="text-base font-black text-emerald-400">${rifa.precio.toFixed(2)}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Cómo Funciona */}
      <section className="mb-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-3.5 backdrop-blur-sm">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 text-xs">
          <div className="flex items-center gap-2 rounded-xl bg-slate-950/60 p-2">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white">
              1
            </span>
            <p className="text-slate-300">
              <strong className="text-white">Toca los números</strong> que quieras jugar.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-slate-950/60 p-2">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-bold text-white">
              2
            </span>
            <p className="text-slate-300">
              Se marcarán en <strong className="text-emerald-400">verde</strong> al elegirlos.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-slate-950/60 p-2">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-600 text-[10px] font-bold text-white">
              3
            </span>
            <p className="text-slate-300">
              Toca <strong className="text-emerald-400">Apartar por WhatsApp</strong> abajo.
            </p>
          </div>
        </div>
      </section>

      {/* Barra de Estado y Leyendas */}
      <section className="sticky top-2 z-20 mb-3 rounded-2xl border border-slate-800/95 bg-slate-950/90 p-2.5 shadow-xl backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-3 font-bold">
            <div className="flex items-center gap-1.5">
              <span className="flex h-5 w-6 items-center justify-center rounded border border-slate-700 bg-slate-800 text-[11px] text-white">
                1
              </span>
              <span className="text-slate-300">Libre ({libres})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="flex h-5 w-6 items-center justify-center rounded border border-emerald-400 bg-emerald-500 text-[11px] font-black text-white">
                ✓
              </span>
              <span className="text-emerald-400">Tu elección ({selectedNums.length})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="flex h-5 w-6 items-center justify-center rounded border border-red-500/50 bg-red-950/60 text-[11px] font-bold text-red-400 line-through">
                2
              </span>
              <span className="text-red-400">Tomado ({ocupados})</span>
            </div>
          </div>

          <div className="text-[11px] font-semibold text-slate-400">
            {porcentaje}% Vendido
          </div>
        </div>
      </section>

      {/* Tablero de 10 Columnas Seleccionable con Soporte Táctil Móvil */}
      <section className="relative z-10 rounded-3xl border border-slate-800 bg-slate-950 p-2 sm:p-5 shadow-2xl">
        <div className="grid grid-cols-10 gap-1 sm:gap-1.5 touch-manipulation">
          {rifa.numeros.map((n) => {
            const numeroDisplay = n.numero;
            const ocupado = n.estado !== "LIBRE";
            const isSelected = selectedNums.includes(numeroDisplay);

            if (ocupado) {
              return (
                <div
                  key={n.id}
                  className="relative flex aspect-square select-none items-center justify-center rounded-md border border-red-500/40 bg-red-950/50 text-[11px] font-black text-red-400/80 shadow-sm xs:text-xs sm:rounded-lg sm:text-sm pointer-events-none opacity-60"
                >
                  <span className="line-through decoration-red-500 decoration-[2.5px] sm:decoration-2">
                    {numeroDisplay}
                  </span>
                </div>
              );
            }

            if (isSelected) {
              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => toggleNumber(numeroDisplay, n.estado)}
                  className="relative flex aspect-square select-none items-center justify-center rounded-md border-2 border-emerald-400 bg-emerald-500 text-[11px] font-black text-white shadow-lg shadow-emerald-500/30 scale-105 z-10 transition duration-100 xs:text-xs sm:rounded-lg sm:text-sm active:scale-95 cursor-pointer touch-manipulation"
                >
                  <span>{numeroDisplay}</span>
                  <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white text-[9px] font-extrabold text-emerald-700 shadow">
                    ✓
                  </span>
                </button>
              );
            }

            return (
              <button
                key={n.id}
                type="button"
                onClick={() => toggleNumber(numeroDisplay, n.estado)}
                className="relative flex aspect-square select-none items-center justify-center rounded-md border border-slate-700 bg-slate-800/95 text-[11px] font-black text-white shadow-sm transition hover:border-emerald-400 hover:bg-slate-700 active:scale-95 xs:text-xs sm:rounded-lg sm:text-sm cursor-pointer touch-manipulation"
              >
                <span>{numeroDisplay}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Botón Flotante Fijo Dinámico de WhatsApp */}
      <div className="fixed bottom-3 left-0 right-0 z-50 pointer-events-none flex justify-center px-3">
        {selectedNums.length > 0 ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto flex w-full max-w-lg items-center justify-between rounded-2xl border-2 border-emerald-400 bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-600 px-4 py-3.5 text-white shadow-2xl shadow-emerald-950 transition hover:brightness-110 active:scale-95 animate-in fade-in slide-in-from-bottom-2 duration-200"
          >
            <div className="text-left">
              <span className="block text-[11px] font-extrabold uppercase tracking-wider text-emerald-100">
                {selectedNums.length} {selectedNums.length === 1 ? "número elegido" : "números elegidos"}
                {totalPagar && ` • Total: $${totalPagar}`}
              </span>
              <span className="block text-xs font-bold text-white truncate max-w-[200px] xs:max-w-[240px] sm:max-w-xs">
                Números: {listaNumerosTexto}
              </span>
            </div>

            <div className="flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 font-black text-emerald-700 shadow-md">
              <span className="text-base">💬</span>
              <span className="text-xs">Apartar ahora</span>
            </div>
          </a>
        ) : (
          <div className="pointer-events-auto flex w-full max-w-md items-center justify-center gap-2 rounded-2xl border border-slate-800 bg-slate-950/95 px-4 py-3 text-xs font-semibold text-slate-400 shadow-xl backdrop-blur-md">
            <span>👆</span>
            <span>Toca cualquier número libre para apartarlo</span>
          </div>
        )}
      </div>
    </main>
  );
}
