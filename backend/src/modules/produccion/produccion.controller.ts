import { Request, Response } from "express";

import { simularProduccion } from "./produccion.service";
import { confirmarProduccion } from "./produccion.service";
import { getLotes, getLoteById } from "./produccion.service";


export const simular = async (
  req: Request,
  res: Response
) => {

  const resultado =
    await simularProduccion(
      req.body.receta_id,
      req.body.cantidad_deseada
    );

  res.json(resultado);
};

export const crearProduccion = async (
  req: Request,
  res: Response
) => {

  try {

    const resultado =
      await confirmarProduccion(
        req.body
      );

    res.status(201).json(resultado);

  } catch (error: any) {

    res.status(400).json({
      message: error.message
    });

  }

};

export const listarLotes = async (
  req: Request,
  res: Response
) => {

  const lotes =
    await getLotes();

  res.json(lotes);

};

export const obtenerLote = async (
  req: Request,
  res: Response
) => {

  const loteId = String(req.params.id);

  const lote =
    await getLoteById(
      loteId
    );

  if (!lote) {

    return res.status(404).json({
      message: "Lote no encontrado"
    });

  }

  res.json(lote);

};