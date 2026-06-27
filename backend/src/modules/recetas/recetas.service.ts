import { prisma } from "../../config/prisma";
import { CreateRecetaDTO } from "./recetas.types";

export const createReceta = async (
  data: CreateRecetaDTO
) => {
  return prisma.tbl_recetas.create({
    data: {
      producto_id: data.producto_id,
      nombre: data.nombre,
      cantidad_base: data.cantidad_base
    }
  });
};

export const getRecetas = async () => {
  return prisma.tbl_recetas.findMany({
    include: {
      producto: true,
      detalles: {
        include: {
          insumo: true
        }
      }
    }
  });
};