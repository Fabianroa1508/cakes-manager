import { Request, Response } from "express";

import {
  getClientes,
  createCliente
} from "./clientes.service";

export const listarClientes = async (
  req: Request,
  res: Response
) => {

  const clientes =
    await getClientes();

  res.json(clientes);

};

export const crearCliente = async (
  req: Request,
  res: Response
) => {

  const cliente =
    await createCliente(
      req.body
    );

  res.status(201).json(cliente);

};