import { formatCurrency } from "../../utils/currency";

interface Props {
  utilidad: number;
  productoEstrella?: string;
  alertas: number;
  stockBajo: number;
  lotesPorVencer: number;
}

export default function ResumenEjecutivoCard({
  utilidad,
  productoEstrella,
  alertas,
}: Props) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 10,
        height: "100%",
      }}
    >
      {/* Utilidad */}
      <div
        style={{
          background: "linear-gradient(135deg,#f8faf5,#eef5e6)",
          borderRadius: 12,
          padding: 14,
          border: "1px solid #eef2e3",
        }}
      >
        <div
          style={{
            fontSize: 12,
            color: "#64748b",
          }}
        >
          Utilidad del mes
        </div>

        <div
          style={{
            fontSize: 32,
            fontWeight: 700,
            color: "#15803d",
            marginTop: 6,
          }}
        >
          {formatCurrency(utilidad)}
        </div>

        <div
          style={{
            marginTop: 8,
            fontSize: 12,
            color: "#64748b",
          }}
        >
          Margen positivo del período
        </div>
      </div>

      {/* Producto estrella + alertas */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 10,
        }}
      >
        <div
          style={{
            background: "#fafaf9",
            borderRadius: 12,
            padding: 14,
            border: "1px solid #f1f5f9",
          }}
        >
          <div
            style={{
              fontSize: 12,
              color: "#64748b",
            }}
          >
            Producto estrella
          </div>

          <div
            style={{
              marginTop: 10,
              fontWeight: 700,
              fontSize: 18,
              color: "#15803d",
            }}
          >
            🏆 {productoEstrella || "N/A"}
          </div>
        </div>

        <div
          style={{
            background: "#fafaf9",
            borderRadius: 12,
            padding: 14,
            border: "1px solid #f1f5f9",
          }}
        >
          <div
            style={{
              fontSize: 12,
              color: "#64748b",
            }}
          >
            Alertas activas
          </div>

          <div
            style={{
              marginTop: 10,
              fontSize: 28,
              fontWeight: 700,
              color:
                alertas > 0
                  ? "#dc2626"
                  : "#16a34a",
            }}
          >
            {alertas}
          </div>

          <div
            style={{
              marginTop: 6,
              fontSize: 12,
              color: "#64748b",
            }}
          >
            Requieren atención
          </div>
        </div>
      </div>
    </div>
  );
}