import { prisma } from "../../config/prisma";
import { CreateCuentaFinancieraDTO } from "./cuentas-financieras.types";

export const getCuentasFinancieras = async () => {

  return prisma.tbl_cuentas_financieras.findMany({
    orderBy: {
      nombre: "asc"
    }
  });

};

export const createCuentaFinanciera = async (
  data: CreateCuentaFinancieraDTO
) => {

  return prisma.tbl_cuentas_financieras.create({
    data
  });

};

export const getMovimientosFinancieros = async () => {

  return prisma.$queryRawUnsafe(
    `
    SELECT *
    FROM vw_movimientos_financieros
    ORDER BY fecha_movimiento DESC
    `
  );

};