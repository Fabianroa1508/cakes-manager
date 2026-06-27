import { prisma } from "../../config/prisma";

export const getTopClientes = async () => {

  return prisma.$queryRawUnsafe(
    `
    SELECT *
    FROM vw_top_clientes
    `
  );

};

export const getProductosStockBajo = async () => {

  return prisma.$queryRawUnsafe(
    `
    SELECT *
    FROM vw_productos_stock_bajo
    `
  );

};

export const getVentasPorDia = async () => {

  return prisma.$queryRawUnsafe(
    `
    SELECT *
    FROM vw_ventas_por_dia
    `
  );

};

export const getRentabilidad = async () => {

  return prisma.$queryRawUnsafe(
    `
    SELECT *
    FROM vw_rentabilidad_producto
    `
  );

};

export const getRankingProductos = async () => {

  const data =
    await prisma.$queryRawUnsafe<any[]>(
      `
      SELECT *
      FROM vw_ranking_productos
      `
    );

  return JSON.parse(
    JSON.stringify(
      data,
      (_, value) =>
        typeof value === "bigint"
          ? Number(value)
          : value
    )
  );

};