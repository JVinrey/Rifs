"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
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
}

export default function EditarRifaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [rifa, setRifa] = useState<Rifa | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/rifas/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setRifa(data);
        if (data.imagenPremio) setImagePreview(data.imagenPremio);
      });
  }, [id]);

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

  async function handleUpdate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = {
      nombre: formData.get("nombre"),
      descripcion: formData.get("descripcion"),
      premio: formData.get("premio"),
      imagenPremio: imagePreview || formData.get("imagenPremioUrl") || null,
      precio: formData.get("precio"),
      estado: formData.get("estado"),
    };

    try {
      const res = await fetch(`/api/rifas/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        router.push("/admin");
        router.refresh();
      } else {
        const err = await res.json();
        setError(err.error || "Error al actualizar la rifa");
      }
    } catch {
      setError("Error de conexión");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    if (!confirm("¿Estás seguro de que deseas ELIMINAR esta rifa y todos sus números? Esta acción no se puede deshacer.")) {
      return;
    }

    setDeleting(true);
    try {
      const res = await fetch(`/api/rifas/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        router.push("/admin");
        router.refresh();
      } else {
        alert("Error al eliminar la rifa");
      }
    } finally {
      setDeleting(false);
    }
  }

  if (!rifa) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-slate-400 text-sm">Cargando datos de la rifa...</p>
      </div>
    );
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
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
              Modificar Sorteo
            </span>
            <h1 className="mt-1 text-2xl font-black text-white sm:text-3xl">
              Editar Rifa
            </h1>
          </div>
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2 text-xs font-bold text-red-400 hover:bg-red-500/20 disabled:opacity-50"
          >
            {deleting ? "Eliminando..." : "🗑️ Eliminar Rifa"}
          </button>
        </div>

        <form onSubmit={handleUpdate} className="mt-6 space-y-4">
          <div>
            <label htmlFor="nombre" className="mb-1.5 block text-xs font-semibold text-slate-300">
              Nombre de la rifa *
            </label>
            <input
              id="nombre"
              name="nombre"
              required
              defaultValue={rifa.nombre}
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
              defaultValue={rifa.premio}
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-xs font-medium text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
            />
          </div>

          {/* Subir foto del premio */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
            <label className="mb-1.5 block text-xs font-semibold text-slate-200">
              Foto del Premio (Subir desde tu Celular o PC)
            </label>

            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-indigo-500/50 bg-indigo-500/10 px-4 py-3 text-xs font-bold text-indigo-300 transition hover:bg-indigo-500/20 active:scale-95">
                <span>📁 {uploading ? "Subiendo archivo..." : "Cambiar foto desde tu dispositivo"}</span>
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
              Descripción o bases
            </label>
            <textarea
              id="descripcion"
              name="descripcion"
              rows={3}
              defaultValue={rifa.descripcion || ""}
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-xs font-medium text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="precio" className="mb-1.5 block text-xs font-semibold text-slate-300">
                Precio por número ($)
              </label>
              <input
                id="precio"
                name="precio"
                type="number"
                step="0.01"
                min="0"
                defaultValue={rifa.precio ?? ""}
                className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-xs font-medium text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
              />
            </div>

            <div>
              <label htmlFor="estado" className="mb-1.5 block text-xs font-semibold text-slate-300">
                Estado del sorteo
              </label>
              <select
                id="estado"
                name="estado"
                defaultValue={rifa.estado}
                className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-xs font-medium text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
              >
                <option value="ACTIVA">🟢 Activa</option>
                <option value="FINALIZADA">🔴 Finalizada</option>
              </select>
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
            {loading ? "Guardando cambios..." : "Actualizar Rifa"}
          </button>
        </form>
      </div>
    </main>
  );
}
