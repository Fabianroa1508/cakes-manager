import { Request, Response } from "express";

import {
  getInsumos,
  createInsumo,
  createManyInsumos
} from "./insumos.service";

export const listarInsumos = async (
  req: Request,
  res: Response
) => {
  const insumos = await getInsumos();

  res.json(insumos);
};

export const crearInsumo = async (
  req: Request,
  res: Response
) => {
  const insumo = await createInsumo(req.body);

  res.status(201).json(insumo);
};

export const crearMuchosInsumos = async (
  req: Request,
  res: Response
) => {
  const result = await createManyInsumos(req.body);

  res.status(201).json(result);
};