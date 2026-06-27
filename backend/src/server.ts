import app from "./app";
import dashboardRoutes from "./modules/dashboard/dashboard.routes";
import comprasRoutes from "./modules/compras/compras.routes";
import reportesRoutes from "./modules/reportes/reportes.routes";
import cuentasFinancierasRoutes from "./modules/cuentas-financieras/cuentas-financieras.routes";


const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor iniciado en puerto ${PORT}`);
});

app.use(
  "/api/compras",
  comprasRoutes
);

app.use(
  "/api/dashboard",
  dashboardRoutes
);

app.use(
  "/api/reportes",
  reportesRoutes
);

app.use(
  "/api/cuentas-financieras",
  cuentasFinancierasRoutes
);