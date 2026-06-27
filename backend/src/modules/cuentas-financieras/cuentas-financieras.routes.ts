import { Router } from "express";

import {
  getAll,
  create,
  movimientos
} from "./cuentas-financieras.controller";

const router = Router();

router.get(
  "/",
  getAll
);

router.post(
  "/",
  create
);

router.get(
  "/movimientos",
  movimientos
);

export default router;