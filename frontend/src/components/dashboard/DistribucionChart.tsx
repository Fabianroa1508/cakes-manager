import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip } from "chart.js";

ChartJS.register(ArcElement, Tooltip);

interface Props {
  ventas: number;
  egresos: number;
  utilidad: number;
}

export default function DistribucionChart({ ventas, egresos, utilidad }: Props) {
  const total = ventas + egresos;

  const chartData = {
    labels: ["Ventas", "Egresos", "Utilidad"],
    datasets: [
      {
        data: [ventas, egresos, utilidad > 0 ? utilidad : 0],
        backgroundColor: ["#1e40af", "#b91c1c", "#15803d"],
        borderWidth: 0,
        hoverOffset: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    cutout: "68%",
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#0f172a",
        callbacks: {
          label: (ctx: any) =>
            ` $${Number(ctx.raw).toLocaleString("es-CO")}`,
        },
      },
    },
  };

  const pct = total > 0 ? Math.round((ventas / total) * 100) : 0;

  const legend = [
    { color: "#1e40af", label: "Ventas",   value: ventas   },
    { color: "#b91c1c", label: "Egresos",  value: egresos  },
    { color: "#15803d", label: "Utilidad", value: utilidad },
  ];

  return (
    <div
      style={{
        background: "#ffffff",
        border: "1px solid rgba(0,0,0,0.08)",
        borderRadius: 10,
        padding: "16px 20px",
      }}
    >
      <div
        style={{
          fontSize: 10,
          fontWeight: 600,
          color: "#64748b",
          textTransform: "uppercase",
          letterSpacing: "0.05em",
          marginBottom: 16,
        }}
      >
        <i className="ti ti-chart-donut" aria-hidden="true" style={{ marginRight: 5 }} />
        Distribución financiera
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>

        {/* Donut */}
        <div style={{ position: "relative", width: 110, height: 110, flexShrink: 0 }}>
          <Doughnut data={chartData} options={options as any} />
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ fontSize: 16, fontWeight: 600, color: "#0f172a" }}>
              {pct}%
            </div>
            <div style={{ fontSize: 10, color: "#94a3b8" }}>ingresos</div>
          </div>
        </div>

        {/* Leyenda */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
          {legend.map(l => (
            <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: l.color,
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: "#475569" }}>{l.label}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#0f172a" }}>
                  ${Math.round(l.value).toLocaleString("es-CO")}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Alertas inventario */}
    </div>
  );
}