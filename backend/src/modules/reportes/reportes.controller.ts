import { Request, Response } from "express";

import {
  getTopClientes,
  getProductosStockBajo,
  getVentasPorDia,
  getRentabilidad,
  getRankingProductos
} from "./reportes.service";

export const topClientes = async (
  req: Request,
  res: Response
) => {

  const data =
    await getTopClientes();

  res.json(data);

};

export const productosStockBajo = async (
  req: Request,
  res: Response
) => {

  const data =
    await getProductosStockBajo();

  res.json(data);

};

export const ventasPorDia = async (
  req: Request,
  res: Response
) => {

  const data =
    await getVentasPorDia();

  res.json(data);

};

export const rentabilidad = async (
  req: Request,
  res: Response
) => {

  const data =
    await getRentabilidad();

  res.json(data);

};

export const rankingProductos = async (
  req: Request,
  res: Response
) => {

  const data =
    await getRankingProductos();

  res.json(data);

};