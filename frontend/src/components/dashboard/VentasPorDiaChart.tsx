import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

interface Props {
  data: any[];
}

export default function VentasPorDiaChart({ data }: Props) {
  const ordenado = [...data].sort(
    (a, b) => new Date(a.fecha).getTime() - new Date(b.fecha).getTime()
  );

  const labels = ordenado.map(item =>
    new Date(item.fecha).toLocaleDateString("es-CO", {
      day: "numeric",
      month: "short",
    })
  );

  const valores = ordenado.map(item => Number(item.total_vendido));
  const totalVentas = valores.reduce((a, b) => a + b, 0);
  const promedio = valores.length > 0 ? totalVentas / valores.length : 0;

  const chartData = {
    labels,
    datasets: [
      {
        label: "Ventas",
        data: valores,
        backgroundColor: "#1e40af",
        borderRadius: 4,
        maxBarThickness: 40,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#0f172a",
        titleFont: { size: 12 },
        bodyFont: { size: 12 },
        callbacks: {
          label: (ctx: any) =>
            ` $${Number(ctx.raw).toLocaleString("es-CO")}`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          font: { size: 11 },
          color: "#94a3b8",
        },
        border: { display: false },
      },
      y: {
        grid: {
          color: "rgba(0,0,0,0.04)",
        },
        ticks: {
          font: { size: 11 },
          color: "#94a3b8",
          callback: (value: any) =>
            `$${(Number(value) / 1000).toFixed(0)}k`,
        },
        border: { display: false },
      },
    },
  };

  return (
    <div
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        padding: "14px 18px",
        width: "100%",
        minWidth: 0,
        overflow: "hidden",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "8px",
        }}
      >
        <div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: "var(--text-secondary)",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              marginBottom: 4,
            }}
          >
            <i className="ti ti-chart-bar" aria-hidden="true" style={{ marginRight: 6 }} />
            Ventas por día
          </div>
        </div>

        <div style={{ display: "flex", gap: 20 }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Total</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>
              ${totalVentas.toLocaleString("es-CO")}
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Promedio</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>
              ${Math.round(promedio).toLocaleString("es-CO")}
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          height: 120,
          width: "100%",
          minWidth: 0,
        }}
      >
        <Bar data={chartData} options={options as any} />
      </div>
    </div>
  );
}