import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import DashboardPage from "../pages/Dashboard/DashboardPage";
import CuentasPorCobrarPage from "../pages/Finanzas/CuentasPorCobrarPage";
import VentasPage from "../pages/Ventas/VentasPage.tsx";
import NuevaVentaPage from "../pages/Ventas/NuevaVentaPage";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/"                            element={<DashboardPage />} />
          <Route path="/ventas"                      element={<VentasPage />} />
          <Route path="/ventas/nueva"                element={<NuevaVentaPage />} />
          <Route path="/finanzas/cuentas-por-cobrar" element={<CuentasPorCobrarPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}