import { Request, Response } from "express";
import {
  createVenta,
  getVentas,
  getVentasPendientes,
  registrarAbono,
  calcularTotalVenta,
  updateVenta,
  getVentaById,
} from "./ventas.service";

export const listarVentas = async (req: Request, res: Response) => {
  const ventas = await getVentas();
  res.json(ventas);
};

export const crearVenta = async (req: Request, res: Response) => {
  try {
    const venta = await createVenta(req.body);
    res.status(201).json(venta);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const listarVentasPendientes = async (req: Request, res: Response) => {
  const ventas = await getVentasPendientes();
  res.json(ventas);
};

export const crearAbono = async (req: Request, res: Response) => {
  try {
    const resultado = await registrarAbono(req.body);
    res.json(resultado);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const calcularVenta = async (
  req: Request,
  res: Response
) => {
  try {
    const { nombre_cliente, detalles } = req.body;

    if (!nombre_cliente || !detalles || !Array.isArray(detalles)) {
      return res.status(400).json({
        message: "nombre_cliente y detalles son requeridos."
      });
    }

    const resultado = await calcularTotalVenta(
      nombre_cliente,
      detalles
    );
    res.json(resultado);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const obtenerVenta = async (
    req: Request,
    res: Response
) => {
    try {
        const id = req.params.id as string;

        const venta = await getVentaById(id);
        res.json(venta);
    } catch (error: any) {
        res.status(400).json({
            message: error.message
        });
    }
};

export const actualizarVenta = async (
    req: Request,
    res: Response
) => {
    try {
        const id = req.params.id as string;

        const venta = await updateVenta(id, req.body);

        res.json(venta);
    } catch (error: any) {
        res.status(400).json({
            message: error.message
        });
    }
};