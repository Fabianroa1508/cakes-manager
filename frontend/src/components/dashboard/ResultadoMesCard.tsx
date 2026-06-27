interface Props {
  ingresos: number;
  egresos: number;
  utilidad: number;
}

export default function ResultadoMesCard({
  ingresos,
  egresos,
  utilidad,
}: Props) {

  const maxValor = Math.max(
    ingresos,
    egresos,
    utilidad,
    1
  );

  const pctIngresos =
    (ingresos / maxValor) * 100;

  const pctEgresos =
    (egresos / maxValor) * 100;

  const pctUtilidad =
    (utilidad / maxValor) * 100;

  return (
    <div
      style={{
      background: "#ffffff",
      border: "1px solid rgba(0,0,0,0.08)",
      borderRadius: 12,
      padding: "16px",
      minHeight: 0,
      }}
    >
      <div
        style={{
          fontSize: 10,
          fontWeight: 600,
          color: "#64748b",
          textTransform: "uppercase",
          letterSpacing: "0.05em",
          marginBottom: 10,
        }}
      >
        <i
          className="ti ti-chart-bar"
          style={{ marginRight: 5 }}
        />
        Resultado del mes
      </div>

      {/* INGRESOS */}
      <div style={{ marginBottom: 12 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 6,
          }}
        >
          <span>Ingresos</span>

          <strong>
            ${ingresos.toLocaleString("es-CO")}
          </strong>
        </div>

        <div
          style={{
            height: 10,
            background: "#e2e8f0",
            borderRadius: 999,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${pctIngresos}%`,
              height: "100%",
              background: "#65a30d",
            }}
          />
        </div>
      </div>

      {/* EGRESOS */}
      <div style={{ marginBottom: 12 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 6,
          }}
        >
          <span>Egresos</span>

          <strong>
            ${egresos.toLocaleString("es-CO")}
          </strong>
        </div>

        <div
          style={{
            height: 10,
            background: "#e2e8f0",
            borderRadius: 999,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${pctEgresos}%`,
              height: "100%",
              background: "#dc2626",
            }}
          />
        </div>
      </div>

      {/* UTILIDAD */}
      <div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 6,
          }}
        >
          <span>Utilidad</span>

          <strong
            style={{
              color: "#2563eb",
            }}
          >
            ${Math.round(utilidad).toLocaleString("es-CO")}
          </strong>
        </div>

        <div
          style={{
            height: 10,
            background: "#e2e8f0",
            borderRadius: 999,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${pctUtilidad}%`,
              height: "100%",
              background: "#2563eb",
            }}
          />
        </div>
      </div>
    </div>
  );
}