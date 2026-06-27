interface Lote {
  id: string;
  codigo_lote: string;
  producto: string;
  dias_restantes: number;
}

interface Props {
  lotes: Lote[];
}

export default function LotesPorVencerCard({
  lotes,
}: Props) {
  return (
    <div
      style={{
        background: "#ffffff",
        border: "1px solid rgba(0,0,0,0.08)",
        borderRadius: 16,
        padding: "18px",
        minHeight: 220,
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
        Vencimientos próximos
      </div>

      {lotes.length === 0 ? (
        <div style={{ color: "#16a34a", fontSize: 13 }}>
          No hay lotes por vencer
        </div>
      ) : (
        lotes.map((lote) => (
          <div
            key={lote.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 10,
            }}
          >
            <span>{lote.producto}</span>

            <span
              style={{
                color: "#dc2626",
                fontWeight: 600,
              }}
            >
              {lote.dias_restantes} días
            </span>
          </div>
        ))
      )}
    </div>
  );
}