import { notFound } from "next/navigation";
import RifaPublicView from "@/app/rifa/[id]/RifaPublicView";

export const dynamic = "force-dynamic";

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

export default async function RifaDirectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const rifa = await getRifa(id);

  if (!rifa) notFound();

  return <RifaPublicView rifa={rifa} />;
}
