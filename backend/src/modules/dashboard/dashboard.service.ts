import { prisma } from "../../config/prisma";

export const getDashboard = async () => {

  const [
    dashboard,
    productos,
    stockBajo,
    lotesPorVencer,
    saldos
  ] = await Promise.all([

    prisma.$queryRawUnsafe<any[]>(`
      SELECT *
      FROM vw_dashboard_general
    `),

    prisma.$queryRawUnsafe<any[]>(`
      SELECT *
      FROM vw_productos_mas_vendidos
      LIMIT 5
    `),

    prisma.$queryRawUnsafe<any[]>(`
      SELECT *
      FROM vw_stock_bajo
    `),

    prisma.$queryRawUnsafe<any[]>(`
      SELECT *
      FROM vw_lotes_por_vencer
      LIMIT 5
    `),

    prisma.$queryRawUnsafe<any[]>(`
      SELECT *
      FROM vw_saldos_cuentas
    `)

  ]);

  return JSON.parse(
    JSON.stringify(
      {
        kpis: dashboard[0],
        topProductos: productos,
        stockBajo,
        lotesPorVencer,
        saldos
      },
      (_, value) =>
        typeof value === "bigint"
          ? Number(value)
          : value
    )
  );

};