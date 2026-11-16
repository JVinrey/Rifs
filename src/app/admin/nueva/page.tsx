"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NuevaRifaPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [error, setError] = useState("");

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        setImagePreview(data.url);
      } else {
        const err = await res.json();
        setError(err.error || "Error al subir la imagen");
      }
    } catch {
      setError("Error de conexión al subir la imagen");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = {
      nombre: formData.get("nombre"),
      descripcion: formData.get("descripcion"),
      premio: formData.get("premio"),
      imagenPremio: imagePreview || formData.get("imagenPremioUrl") || null,
      cantidad: formData.get("cantidad"),
      precio: formData.get("precio"),
    };

    try {
      const res = await fetch("/api/rifas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        router.push("/admin");
        router.refresh();
      } else {
        const err = await res.json();
        setError(err.error || "Error al crear la rifa");
      }
    } catch {
      setError("Error de conexión con el servidor");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-8 sm:py-12">
      <Link
        href="/admin"
        className="mb-6 inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/80 px-3.5 py-1.5 text-xs font-semibold text-slate-300 transition hover:border-slate-700 hover:bg-slate-800 hover:text-white"
      >
        <span>←</span>
        <span>Volver al panel</span>
      </Link>

      <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8 shadow-2xl backdrop-blur-sm">
        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
          Nuevo Sorteo
        </span>
        <h1 className="mt-1 text-2xl font-black text-white sm:text-3xl">
          Crear Rifa
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Configura los datos del sorteo. Los números se generarán automáticamente en el sistema.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="nombre" className="mb-1.5 block text-xs font-semibold text-slate-300">
              Nombre de la rifa *
            </label>
            <input
              id="nombre"
              name="nombre"
              required
              placeholder="Ej: Gran Rifa Solidaria de Fin de Año"
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-xs font-medium text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
            />
          </div>

          <div>
            <label htmlFor="premio" className="mb-1.5 block text-xs font-semibold text-slate-300">
              Premio principal *
            </label>
            <input
              id="premio"
              name="premio"
              required
              placeholder="Ej: Moto 0km / Smart TV 65'' / $500 USD"
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-xs font-medium text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
            />
          </div>

          {/* Subir foto del premio desde el dispositivo o URL */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
            <label className="mb-1.5 block text-xs font-semibold text-slate-200">
              Foto del Premio (Subir desde tu Celular o PC)
            </label>

            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-indigo-500/50 bg-indigo-500/10 px-4 py-3 text-xs font-bold text-indigo-300 transition hover:bg-indigo-500/20 active:scale-95">
                <span>📁 {uploading ? "Subiendo archivo..." : "Elegir foto de tu dispositivo"}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  disabled={uploading}
                  className="hidden"
                />
              </label>

              {imagePreview && (
                <div className="flex items-center gap-3">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-amber-500/40 bg-slate-900 shadow">
                    <img
                      src={imagePreview}
                      alt="Vista previa"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setImagePreview("")}
                    className="text-xs text-red-400 hover:text-red-300"
                  >
                    Quitar foto
                  </button>
                </div>
              )}
            </div>

            <div className="mt-3 border-t border-slate-800/80 pt-3">
              <span className="block text-[11px] text-slate-400">
                O si prefieres, pega un enlace directo de internet:
              </span>
              <input
                id="imagenPremioUrl"
                name="imagenPremioUrl"
                type="url"
                value={imagePreview.startsWith("http") ? imagePreview : ""}
                onChange={(e) => setImagePreview(e.target.value)}
                placeholder="https://..."
                className="mt-1 w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="descripcion" className="mb-1.5 block text-xs font-semibold text-slate-300">
              Descripción o bases del sorteo
            </label>
            <textarea
              id="descripcion"
              name="descripcion"
              rows={3}
              placeholder="Ej: Se sortea por Lotería Nacional el día 24 de Diciembre a las 21:00hs..."
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-xs font-medium text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="cantidad" className="mb-1.5 block text-xs font-semibold text-slate-300">
                Cantidad de números *
              </label>
              <input
                id="cantidad"
                name="cantidad"
                type="number"
                min="1"
                max="10000"
                required
                defaultValue="100"
                placeholder="Ej. 100 o 500"
                className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-xs font-medium text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
              />
              <span className="mt-1 block text-[10px] text-slate-500">
                Se crearán del 1 al N
              </span>
            </div>

            <div>
              <label htmlFor="precio" className="mb-1.5 block text-xs font-semibold text-slate-300">
                Precio por número
              </label>
              <input
                id="precio"
                name="precio"
                type="number"
                step="0.01"
                min="0"
                placeholder="Ej. 10.00"
                className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-xs font-medium text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
              />
              <span className="mt-1 block text-[10px] text-slate-500">
                Opcional para mostrar en web
              </span>
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs font-semibold text-red-400">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || uploading}
            className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 py-3 text-xs font-bold text-white shadow-lg shadow-indigo-600/30 transition hover:opacity-95 disabled:opacity-50 sm:text-sm"
          >
            {loading ? "Creando rifa y generando números..." : "Crear y Publicar Rifa"}
          </button>
        </form>
      </div>
    </main>
  );
}
