import { formatCurrency } from "../../utils/currency";

interface Producto {
  producto_id: string;
  nombre: string;
  unidades_vendidas: number;
  valor_vendido: string;
  cantidad_ventas: number;
}

interface Props {
  productos: Producto[];
}

export default function TopProductosCard({
  productos,
}: Props) {
  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid #e5e7eb",
        borderRadius: 16,
        padding: 20,
        minHeight: 180,
        maxHeight: 220,
        overflowY: "auto",
      }}
    >
      <div
        style={{
          fontWeight: 700,
          fontSize: 14,
          marginBottom: 14,
          color: "#0f172a",
          textTransform: "uppercase",
          letterSpacing: ".04em",
        }}
      >
        Top productos
      </div>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: 13,
        }}
      >
        <thead>
          <tr
            style={{
              background: "#f1f5f9",
            }}
          >
            <th style={{ textAlign: "left", padding: 8 }}>#</th>
            <th style={{ textAlign: "left", padding: 8 }}>Producto</th>
            <th style={{ textAlign: "center", padding: 8 }}>Unidades</th>
            <th style={{ textAlign: "right", padding: 8 }}>Ventas</th>
          </tr>
        </thead>

        <tbody>
          {productos.map((p, i) => (
            <tr key={p.producto_id}>
              <td style={{ padding: 8 }}>{i + 1}</td>

              <td style={{ padding: 8 }}>
                <strong>{p.nombre}</strong>
              </td>

              <td
                style={{
                  padding: 8,
                  textAlign: "center",
                }}
              >
                {p.unidades_vendidas}
              </td>

              <td
                style={{
                  padding: 8,
                  textAlign: "right",
                  color: "#1d4ed8",
                  fontWeight: 600,
                }}
              >
                {formatCurrency(
                  Number(p.valor_vendido)
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}