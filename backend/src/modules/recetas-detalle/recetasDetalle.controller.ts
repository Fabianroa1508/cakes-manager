import { Request, Response } from "express";

import {
  createRecetaDetalle,
  createManyRecetaDetalles,
  getRecetaDetalles
} from "./recetasDetalle.service";

export const crearRecetaDetalle = async (
  req: Request,
  res: Response
) => {
  const detalle = await createRecetaDetalle(req.body);

  res.status(201).json(detalle);
};

export const listarRecetaDetalles = async (
  req: Request,
  res: Response
) => {
  const detalles = await getRecetaDetalles();

  res.json(detalles);
};

export const crearMuchosDetalles = async (
  req: Request,
  res: Response
) => {
  const result = await createManyRecetaDetalles(
    req.body
  );

  res.status(201).json(result);
};