import { notFound } from "next/navigation";
import RifaPublicView from "./RifaPublicView";

async function getRifa(id: string) {
  try {
    const { prisma } = await import("@/lib/prisma");
    return await prisma.rifa.findUnique({
      where: { id },
      include: {
        numeros: {
          orderBy: { numero: "asc" },
        },
      },
    });
  } catch {
    return null;
  }
}

export const dynamic = "force-dynamic";

export default async function RifaPublicPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const rifa = await getRifa(id);

  if (!rifa) notFound();

  return <RifaPublicView rifa={rifa} />;
}
