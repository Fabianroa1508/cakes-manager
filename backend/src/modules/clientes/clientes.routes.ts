import { Router } from "express";

import {
  listarClientes,
  crearCliente
} from "./clientes.controller";

const router = Router();

router.get(
  "/",
  listarClientes
);

router.post(
  "/",
  crearCliente
);

export default router;