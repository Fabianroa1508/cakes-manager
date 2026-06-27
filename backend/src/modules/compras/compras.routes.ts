import { Router } from "express";

import {
  listarCompras,
  crearCompra
} from "./compras.controller";

const router = Router();

router.get(
  "/",
  listarCompras
);

router.post(
  "/",
  crearCompra
);

export default router;