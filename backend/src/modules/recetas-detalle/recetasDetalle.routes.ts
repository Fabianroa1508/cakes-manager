import { Router } from "express";

import {
  crearRecetaDetalle,
  crearMuchosDetalles,
  listarRecetaDetalles
} from "./recetasDetalle.controller";

const router = Router();

router.get("/", listarRecetaDetalles);

router.post("/", crearRecetaDetalle);

router.post(
  "/bulk",
  crearMuchosDetalles
);

export default router;