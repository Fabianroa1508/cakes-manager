import { Router } from "express";

import {
  listarProductos,
  crearProducto
} from "./productos.controller";

const router = Router();

router.get("/", listarProductos);

router.post("/", crearProducto);

export default router;