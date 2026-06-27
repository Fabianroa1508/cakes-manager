import { formatCurrency } from "../../utils/currency";

interface Cuenta {
  nombre: string;
  saldo_actual: string;
}

interface Props {
  cuentas: Cuenta[];
}

export default function SaldosCuentasCard({
  cuentas,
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
          color: "#0f172a",
          textTransform: "uppercase",
          letterSpacing: ".04em",
        }}
      >
        Saldos financieros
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
              background: "#f8fafc",
            }}
          >
            <th style={{ textAlign: "left", padding: 8 }}>
              Cuenta
            </th>

            <th
              style={{
                textAlign: "right",
                padding: 8,
              }}
            >
              Saldo
            </th>
          </tr>
        </thead>

        <tbody>
          {cuentas.map((cuenta) => (
            <tr key={cuenta.nombre}>
              <td style={{ padding: 8 }}>
                {cuenta.nombre}
              </td>

              <td
                style={{
                  padding: 8,
                  textAlign: "right",
                  color: "#15803d",
                  fontWeight: 600,
                }}
              >
                {formatCurrency(
                  Number(cuenta.saldo_actual)
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}