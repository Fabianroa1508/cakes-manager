import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import DashboardPage from "../pages/Dashboard/DashboardPage";
import CuentasPorCobrarPage from "../pages/Finanzas/CuentasPorCobrarPage";
import VentasPage from "../pages/Ventas/VentasPage.tsx";
import VentaFormPage from "../pages/Ventas/VentaFormPage";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/"                            element={<DashboardPage />} />
          <Route path="/ventas"                      element={<VentasPage />} />
          <Route path="/ventas/nueva" element={<VentaFormPage />} />
          <Route path="/finanzas/cuentas-por-cobrar" element={<CuentasPorCobrarPage />} />
          <Route path="/ventas/nueva" element={<VentaFormPage />} />
          <Route path="/ventas/:id/editar" element={<VentaFormPage />} />
          <Route path="/ventas/:id/duplicar" element={<VentaFormPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}