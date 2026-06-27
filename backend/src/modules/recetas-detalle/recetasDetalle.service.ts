import { prisma } from "../../config/prisma";
import { CreateRecetaDetalleDTO } from "./recetasDetalle.types";

export const createRecetaDetalle = async (
  data: CreateRecetaDetalleDTO
) => {
  return prisma.tbl_recetas_detalle.create({
    data
  });
};

export const getRecetaDetalles = async () => {
  return prisma.tbl_recetas_detalle.findMany({
    include: {
      receta: true,
      insumo: true
    }
  });
};

export const createManyRecetaDetalles = async (
  data: CreateRecetaDetalleDTO[]
) => {
  return prisma.tbl_recetas_detalle.createMany({
    data,
    skipDuplicates: true
  });
};