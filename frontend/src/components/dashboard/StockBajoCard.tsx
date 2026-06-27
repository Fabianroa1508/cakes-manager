interface Item {
  nombre: string;
  stock_actual: number;
  stock_minimo: number;
  unidad_medida: string;
}

interface Props {
  items: Item[];
}

export default function StockBajoCard({ items }: Props) {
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
        Inventario crítico
      </div>

      {items.length === 0 ? (
        <div style={{ color: "#16a34a", fontSize: 13 }}>
          No hay alertas de stock
        </div>
      ) : (
        items.map((item) => (
          <div
            key={item.nombre}
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 10,
            }}
          >
            <span>{item.nombre}</span>

            <span
              style={{
                color: "#dc2626",
                fontWeight: 600,
              }}
            >
              {item.stock_actual} {item.unidad_medida}
            </span>
          </div>
        ))
      )}
    </div>
  );
}