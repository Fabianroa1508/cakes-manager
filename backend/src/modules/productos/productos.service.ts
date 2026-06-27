import { prisma } from "../../config/prisma";
import { CreateProductoDTO } from "./productos.types";

export const getProductos = async () => {
  return prisma.tbl_productos.findMany({
    where: {
      activo: true
    },
    orderBy: {
      nombre: "asc"
    }
  });
};

export const createProducto = async (
  data: CreateProductoDTO
) => {
  return prisma.tbl_productos.create({
    data: {
      nombre: data.nombre,
      descripcion: data.descripcion,

      categoria: data.categoria,
      tipo_producto: data.tipo_producto,

      precio_unitario: data.precio_unitario,

      aplica_promocion: data.aplica_promocion ?? false,
      cantidad_promocion: data.cantidad_promocion,
      valor_promocion: data.valor_promocion,

      vida_util_dias: data.vida_util_dias ?? 5
    }
  });
};