import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

// GET single rifa with numbers (public)
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const rifa = await prisma.rifa.findUnique({
      where: { id },
      include: {
        numeros: {
          orderBy: { numero: "asc" },
        },
      },
    });

    if (!rifa) {
      return NextResponse.json(
        { error: "Rifa no encontrada" },
        { status: 404 }
      );
    }

    return NextResponse.json(rifa);
  } catch {
    return NextResponse.json(
      { error: "Error al obtener la rifa" },
      { status: 500 }
    );
  }
}

// PUT update rifa (admin only)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const { id } = await params;
    const data = await request.json();

    const rifa = await prisma.rifa.update({
      where: { id },
      data: {
        nombre: data.nombre,
        descripcion: data.descripcion,
        premio: data.premio,
        imagenPremio: data.imagenPremio || null,
        precio: data.precio ? parseFloat(data.precio) : null,
        estado: data.estado,
      },
    });

    return NextResponse.json(rifa);
  } catch {
    return NextResponse.json(
      { error: "Error al actualizar la rifa" },
      { status: 500 }
    );
  }
}

// DELETE rifa (admin only)
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const { id } = await params;
    await prisma.rifa.delete({ where: { id } });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Error al eliminar la rifa" },
      { status: 500 }
    );
  }
}
