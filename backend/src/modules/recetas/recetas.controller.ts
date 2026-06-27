import { Request, Response } from "express";

import {
  createReceta,
  getRecetas
} from "./recetas.service";

export const crearReceta = async (
  req: Request,
  res: Response
) => {
  const receta = await createReceta(req.body);

  res.status(201).json(receta);
};

export const listarRecetas = async (
  req: Request,
  res: Response
) => {
  const recetas = await getRecetas();

  res.json(recetas);
};