import { useEffect, useState } from "react";
import { getDashboard, getVentasPorDia } from "../../services/dashboard.service";
import { formatCurrency } from "../../utils/currency";

import VentasPorDiaChart from "../../components/dashboard/VentasPorDiaChart";
import ResultadoMesCard from "../../components/dashboard/ResultadoMesCard";
import TopProductosCard from "../../components/dashboard/TopProductosCard";
import SaldosCuentasCard from "../../components/dashboard/SaldosCuentasCard";
import ExecutiveKpiCard from "../../components/dashboard/ExecutiveKpiCard";
import LotesPorVencerCard from "../../components/dashboard/LotesPorVencerCard";
import StockBajoCard from "../../components/dashboard/StockBajoCard";
import ResumenEjecutivoCard from "../../components/dashboard/ResumenEjecutivoCard";

export default function DashboardPage() {
  const [dashboard, setDashboard] = useState<any>(null);
  const [ventasPorDia, setVentasPorDia] = useState<any[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [dashboardData, ventasData] = await Promise.all([
      getDashboard(),
      getVentasPorDia(),
    ]);

    setDashboard(dashboardData);
    setVentasPorDia(ventasData);
  };

  const kpis = dashboard?.kpis;

  const ventas = Number(kpis?.ventas_totales ?? 0);
  const egresos = Number(kpis?.egresos_totales ?? 0);
  const utilidad = Number(kpis?.utilidad_mes ?? 0);

return (
  <div
    style={{
      width: "100%",
      maxWidth: "100%",
      overflowX: "hidden",
      boxSizing: "border-box",
    }}
  >
    {/* HEADER */}

    <div style={{ marginBottom: 10 }}>
      <h1
        style={{
          fontSize: 26,
          fontWeight: 700,
          color: "#3b2416",
          marginBottom: 4,
        }}
      >
        Dashboard Gerencial
      </h1>

      <p
        style={{
          color: "#64748b",
          fontSize: 14,
        }}
      >
        Resumen ejecutivo de CAK'es
      </p>
    </div>

    {/* KPI */}

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: 16,
        marginBottom: 14,
      }}
    >
      <ExecutiveKpiCard
        titulo="SALDO DISPONIBLE"
        valor={formatCurrency(kpis?.balance_actual)}
        subtitulo="En todas las cuentas"
        icono="pi pi-wallet"
        color="#4d7c0f"
      />

      <ExecutiveKpiCard
        titulo="VENTAS TOTALES"
        valor={formatCurrency(kpis?.ventas_totales)}
        subtitulo="Ventas registradas"
        icono="pi pi-shopping-cart"
        color="#2563eb"
      />

      <ExecutiveKpiCard
        titulo="EGRESOS TOTALES"
        valor={formatCurrency(kpis?.egresos_totales)}
        subtitulo="Compras + gastos operativos"
        icono="pi pi-arrow-down"
        color="#dc2626"
      />

      <ExecutiveKpiCard
        titulo="CUENTAS POR COBRAR"
        valor={formatCurrency(kpis?.ingresos_pendientes)}
        subtitulo="Clientes pendientes"
        icono="pi pi-users"
        color="#ea580c"
      />
    </div>

    {/* FILA 2 */}

    <div
  style={{
    display: "grid",
    gridTemplateColumns: "280px minmax(0, 1fr)",
    gap: 10,
    alignItems: "start",
    width: "100%",
    minWidth: 0,
    marginBottom: 14,
  }}
>
  <ResultadoMesCard
    ingresos={ventas}
    egresos={egresos}
    utilidad={utilidad}
  />

  <div
    style={{
      minWidth: 0,
      overflow: "hidden",
    }}
  >
    <VentasPorDiaChart
      data={ventasPorDia}
    />
  </div>
</div>

    {/* FILA 3 */}

    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit, minmax(320px, 1fr))",
        gap: 16,
        marginTop: 14,
        marginBottom: 14,
      }}
    >
      <TopProductosCard
        productos={dashboard?.topProductos ?? []}
      />

      <SaldosCuentasCard
        cuentas={dashboard?.saldos ?? []}
      />

      <ResumenEjecutivoCard
        utilidad={Number(kpis?.utilidad_mes ?? 0)}
        productoEstrella={
          dashboard?.topProductos?.[0]?.nombre
        }
        alertas={
          (dashboard?.stockBajo?.length ?? 0) +
          (dashboard?.lotesPorVencer?.length ?? 0)
        }
        stockBajo={
          dashboard?.stockBajo?.length ?? 0
        }
        lotesPorVencer={
          dashboard?.lotesPorVencer?.length ?? 0
        }
      />
    </div>

    {/* FILA 4 */}

    <div
  style={{
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(320px, 1fr))",
    gap: 16,
    marginBottom: 20,
  }}
>
  <StockBajoCard
    items={dashboard?.stockBajo ?? []}
  />

  <LotesPorVencerCard
    lotes={dashboard?.lotesPorVencer ?? []}
  />
</div>
    </div>
);

}