import { prisma } from "../../config/prisma";
import { ConfirmarProduccionDTO } from "./produccion.types";

export const simularProduccion = async (
  recetaId: string,
  cantidadDeseada: number
) => {

  const receta = await prisma.tbl_recetas.findUnique({
    where: {
      id: recetaId
    },
    include: {
      producto: true,
      detalles: {
        include: {
          insumo: true
        }
      }
    }
  });

  if (!receta) {
    throw new Error("Receta no encontrada");
  }

  const factor =
    cantidadDeseada / receta.cantidad_base;

  const insumos =
    receta.detalles.map(detalle => ({
      insumo_id: detalle.insumo.id,
      nombre: detalle.insumo.nombre,
      unidad_medida: detalle.insumo.unidad_medida,
      cantidad_requerida:
        Number(detalle.cantidad) * factor,
      stock_actual:
        Number(detalle.insumo.stock_actual)
    }));

  return {
    producto: receta.producto.nombre,
    receta: receta.nombre,
    cantidad_base: receta.cantidad_base,
    cantidad_deseada: cantidadDeseada,
    insumos
  };

};

export const confirmarProduccion = async (
  data: ConfirmarProduccionDTO
) => {

  const resultado =
    await prisma.$queryRawUnsafe(
      `
      SELECT *
      FROM fn_registrar_produccion(
        $1::text,
        $2::integer,
        $3::timestamp,
        $4::text
      )
      `,
      data.receta_id,
      Number(data.cantidad_producida),
      data.fecha_produccion || null,
      data.observaciones || null
    );

  return resultado;

};

export const getLotes = async () => {

  return prisma.tbl_lotes_produccion.findMany({
    include: {
      producto: true,
      receta: true
    },
    orderBy: {
      fecha_produccion: "desc"
    }
  });

};

export const getLoteById = async (
  id: string
) => {

  return prisma.tbl_lotes_produccion.findUnique({
    where: {
      id
    },
    include: {
      producto: true,
      receta: true,
      consumos_insumos: {
        include: {
          insumo: true
        }
      }
    }
  });

};