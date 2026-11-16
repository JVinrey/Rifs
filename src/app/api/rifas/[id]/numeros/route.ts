import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

// PUT update a number (assign/free) - admin only
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const { id: rifaId } = await params;
    const { numero, nombre, apellido, telefono, estado } =
      await request.json();

    if (estado === "LIBRE") {
      // Free the number
      await prisma.numero.update({
        where: { rifaId_numero: { rifaId, numero: parseInt(numero) } },
        data: {
          nombre: null,
          apellido: null,
          telefono: null,
          estado: "LIBRE",
        },
      });
    } else {
      // Assign or update the number
      if (!nombre || !apellido) {
        return NextResponse.json(
          { error: "Nombre y apellido son requeridos" },
          { status: 400 }
        );
      }

      await prisma.numero.update({
        where: { rifaId_numero: { rifaId, numero: parseInt(numero) } },
        data: { nombre, apellido, telefono, estado },
      });
    }

    // Return updated rifa with all numbers
    const rifa = await prisma.rifa.findUnique({
      where: { id: rifaId },
      include: { numeros: { orderBy: { numero: "asc" } } },
    });

    return NextResponse.json(rifa);
  } catch {
    return NextResponse.json(
      { error: "Error al actualizar el número" },
      { status: 500 }
    );
  }
}
