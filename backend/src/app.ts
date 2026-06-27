import express from "express";
import cors from "cors";

import authRoutes from "./modules/auth/auth.routes";
import productosRoutes from "./modules/productos/productos.routes";
import insumosRoutes from "./modules/insumos/insumos.routes";
import recetasRoutes from "./modules/recetas/recetas.routes";
import recetasDetalleRoutes from "./modules/recetas-detalle/recetasDetalle.routes";
import produccionRoutes from "./modules/produccion/produccion.routes";
import ventasRoutes from "./modules/ventas/ventas.routes";
import clientesRoutes from "./modules/clientes/clientes.routes";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173"
  })
);

app.use(express.json());

app.get("/health", (_, res) => {
  res.json({
    status: "ok",
    app: "CAK'es Manager"
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/productos", productosRoutes);
app.use("/api/insumos", insumosRoutes);
app.use("/api/recetas", recetasRoutes);
app.use("/api/recetas-detalle", recetasDetalleRoutes);
app.use("/api/produccion", produccionRoutes);
app.use("/api/ventas", ventasRoutes);
app.use("/api/clientes", clientesRoutes);

export default app;