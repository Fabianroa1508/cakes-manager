import { prisma } from "../../config/prisma";
import { CreateInsumoDTO } from "./insumos.types";

export const getInsumos = async () => {
  return prisma.tbl_insumos.findMany({
    where: {
      activo: true
    },
    orderBy: {
      nombre: "asc"
    }
  });
};

export const createInsumo = async (
  data: CreateInsumoDTO
) => {
  return prisma.tbl_insumos.create({
    data: {
      nombre: data.nombre,
      unidad_medida: data.unidad_medida
    }
  });
};

export const createManyInsumos = async (
  data: CreateInsumoDTO[]
) => {
  return prisma.tbl_insumos.createMany({
    data,
    skipDuplicates: true
  });
};