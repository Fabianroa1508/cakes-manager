import { Router } from "express";

import {
  listarInsumos,
  crearInsumo,
  crearMuchosInsumos
} from "./insumos.controller";

const router = Router();

router.get("/", listarInsumos);

router.post("/", crearInsumo);

router.post("/bulk", crearMuchosInsumos);

export default router;