import { redirect } from "next/navigation";

// La portada raíz redirige al admin si intentan entrar directamente
export default function HomePage() {
  redirect("/admin/login");
}
