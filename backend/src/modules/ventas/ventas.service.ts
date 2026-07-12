import { prisma } from "../../config/prisma";
import { CreateVentaDTO, RegistrarAbonoDTO } from "./ventas.types";

export const getVentas = async () => {
  return prisma.tbl_ventas.findMany({
    include: {
      detalles: {
        include: {
          producto: {
            select: {
              id: true,
              nombre: true,
            },
          },
        },
      },
    },
    orderBy: {
      fecha_venta: "desc",
    },
  });
};

export const createVenta = async (data: CreateVentaDTO) => {
  const resultado = await prisma.$queryRawUnsafe(
    `
    SELECT *
    FROM fn_registrar_venta(
      $1,
      $2,
      $3::jsonb,
      $4,
      $5,
      $6::date
    )
    `,
    data.nombre_cliente,
    data.cuenta_financiera_id ?? null,
    JSON.stringify(data.detalles),
    data.valor_pagado ?? null,
    data.observaciones ?? null,
    data.fecha_venta ?? null
  );

  return resultado;
};

export const getVentasPendientes = async () => {
  return prisma.tbl_ventas.findMany({
    where: {
      saldo_pendiente: {
        gt: 0,
      },
    },
    orderBy: {
      fecha_venta: "asc",
    },
  });
};

export const registrarAbono = async (data: RegistrarAbonoDTO) => {
  await prisma.$executeRawUnsafe(
    `
    SELECT fn_registrar_abono_venta(
      $1,
      $2,
      $3::numeric
    )
    `,
    data.venta_id,
    data.cuenta_financiera_id,
    data.valor
  );

  return {
    success: true,
  };
};

export const calcularTotalVenta = async (
  nombre_cliente: string,
  detalles: { producto_id: string; cantidad: number }[]
) => {
  const resultado = await prisma.$queryRawUnsafe<any[]>(
    `
    SELECT *
    FROM fn_calcular_total_venta(
      $1,
      $2::jsonb
    )
    `,
    nombre_cliente,
    JSON.stringify(detalles)
  );

  return resultado[0];
};

export const getVentaById = async (id: string) => {
  return prisma.tbl_ventas.findUnique({
    where: {
      id,
    },
    include: {
      detalles: {
        include: {
          producto: true,
        },
      },
    },
  });
};

export const updateVenta = async (
  id: string,
  data: CreateVentaDTO
) => {
  await prisma.$transaction(async (tx) => {

    await tx.$executeRawUnsafe(
      `
      SELECT fn_eliminar_venta($1)
      `,
      id
    );

    await tx.$queryRawUnsafe(
      `
      SELECT *
      FROM fn_registrar_venta(
        $1,
        $2,
        $3::jsonb,
        $4,
        $5,
        $6::date
      )
      `,
      data.nombre_cliente,
      data.cuenta_financiera_id ?? null,
      JSON.stringify(data.detalles),
      data.valor_pagado ?? null,
      data.observaciones ?? null,
      data.fecha_venta ?? null
    );

  });

  return {
    success: true,
    message: "Venta actualizada correctamente",
  };
};