import { Router } from "express";

import { simular } from "./produccion.controller";
import { crearProduccion } from "./produccion.controller";
import { listarLotes, obtenerLote } from "./produccion.controller";

const router = Router();

router.post(
  "/simular",
  simular
);

router.post(
  "/confirmar",
  crearProduccion
);

router.get(
  "/lotes",
  listarLotes
);

router.get(
  "/lotes/:id",
  obtenerLote
);

export default router;