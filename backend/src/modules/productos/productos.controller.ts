import { Request, Response } from "express";

import {
  getProductos,
  createProducto
} from "./productos.service";

export const listarProductos = async (
  req: Request,
  res: Response
) => {
  const productos = await getProductos();

  res.json(productos);
};

export const crearProducto = async (
  req: Request,
  res: Response
) => {
  const producto = await createProducto(req.body);

  res.status(201).json(producto);
};