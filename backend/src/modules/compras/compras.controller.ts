import { Request, Response } from "express";

import {
  getCompras,
  createCompra
} from "./compras.service";

export const listarCompras = async (
  req: Request,
  res: Response
) => {

  const compras =
    await getCompras();

  res.json(compras);

};

export const crearCompra = async (
  req: Request,
  res: Response
) => {

  try {

    const compra =
      await createCompra(
        req.body
      );

    res.status(201).json(compra);

  } catch (error: any) {

    res.status(400).json({
      message: error.message
    });

  }

};