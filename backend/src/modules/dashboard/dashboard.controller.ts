import { Request, Response } from "express";
import { getDashboard } from "./dashboard.service";

export const dashboard = async (
  req: Request,
  res: Response
) => {

  const resultado =
    await getDashboard();

  res.json(resultado);

};