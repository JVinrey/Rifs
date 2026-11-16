import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

// GET all rifas (public)
export async function GET() {
  try {
    const rifas = await prisma.rifa.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        _count: {
          select: { numeros: { where: { estado: { not: "LIBRE" } } } },
        },
      },
    });
    return NextResponse.json(rifas);
  } catch {
    return NextResponse.json(
      { error: "Error al obtener rifas" },
      { status: 500 }
    );
  }
}

// POST create rifa (admin only)
export async function POST(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const { nombre, descripcion, premio, imagenPremio, cantidad, precio } =
      await request.json();

    if (!nombre || !premio || !cantidad) {
      return NextResponse.json(
        { error: "Nombre, premio y cantidad son requeridos" },
        { status: 400 }
      );
    }

    const rifa = await prisma.rifa.create({
      data: {
        nombre,
        descripcion,
        premio,
        imagenPremio: imagenPremio || null,
        cantidad: parseInt(cantidad),
        precio: precio ? parseFloat(precio) : null,
        numeros: {
          create: Array.from({ length: parseInt(cantidad) }, (_, i) => ({
            numero: i + 1,
          })),
        },
      },
    });

    return NextResponse.json(rifa, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Error al crear la rifa" },
      { status: 500 }
    );
  }
}
