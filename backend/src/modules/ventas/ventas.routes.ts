import { Router } from "express";

import {
  listarVentas,
  crearVenta,
  listarVentasPendientes,
  crearAbono,
  calcularVenta,
  obtenerVenta,
  actualizarVenta,
} from "./ventas.controller";

const router = Router();

router.get("/",          listarVentas);
router.get("/pendientes", listarVentasPendientes);
router.post("/",          crearVenta);
router.post("/abonos",    crearAbono);
router.post("/calcular",  calcularVenta);
router.get("/:id", obtenerVenta);
router.put("/:id", actualizarVenta);

export default router;