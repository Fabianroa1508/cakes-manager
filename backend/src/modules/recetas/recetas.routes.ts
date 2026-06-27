import { Router } from "express";

import {
  crearReceta,
  listarRecetas
} from "./recetas.controller";

const router = Router();

router.get("/", listarRecetas);

router.post("/", crearReceta);

export default router;