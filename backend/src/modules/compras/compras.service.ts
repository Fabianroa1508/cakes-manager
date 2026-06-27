import { prisma } from "../../config/prisma";
import { CreateCompraDTO } from "./compras.types";

export const getCompras = async () => {

  return prisma.tbl_compras.findMany({
    include: {
      detalles: {
        include: {
          insumo: true
        }
      }
    }
  });

};

export const createCompra = async (
  data: CreateCompraDTO
) => {

  const resultado =
    await prisma.$queryRawUnsafe(
      `
      SELECT *
      FROM fn_registrar_compra(
        $1,
        $2::jsonb,
        $3
      )
      `,
      data.cuenta_financiera_id ?? null,
      JSON.stringify(data.detalles),
      data.observaciones ?? null
    );

  return resultado;

};