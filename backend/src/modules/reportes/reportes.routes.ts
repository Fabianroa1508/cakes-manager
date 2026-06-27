import { Router } from "express";

import {
  topClientes,
  productosStockBajo,
  ventasPorDia,
  rentabilidad,
  rankingProductos
} from "./reportes.controller";

const router = Router();

router.get(
  "/top-clientes",
  topClientes
);

router.get(
  "/productos-stock-bajo",
  productosStockBajo
);

router.get(
  "/ventas-por-dia",
  ventasPorDia
);

router.get(
  "/rentabilidad",
  rentabilidad
);

router.get(
  "/ranking-productos",
  rankingProductos
);

export default router;