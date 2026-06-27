import { Request, Response } from "express";

import {
  getCuentasFinancieras,
  createCuentaFinanciera,
  getMovimientosFinancieros
} from "./cuentas-financieras.service";


export const getAll = async (
  req: Request,
  res: Response
) => {

  const data =
    await getCuentasFinancieras();

  res.json(data);

};

export const create = async (
  req: Request,
  res: Response
) => {

  const data =
    await createCuentaFinanciera(
      req.body
    );

  res.json(data);

};

export const movimientos = async (
  req: Request,
  res: Response
) => {

  const data =
    await getMovimientosFinancieros();

  res.json(data);

};