import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sorteos & Rifas Online",
  description: "Consulta y aparta tus números en tiempo real.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body className="flex min-h-screen flex-col font-sans">
        <div className="flex-1">{children}</div>

        <footer className="border-t border-slate-900 bg-slate-950/80 py-5 text-center text-xs text-slate-500">
          <p>© 2026 Sistema transparente de gestión de sorteos</p>
        </footer>
      </body>
    </html>
  );
}
