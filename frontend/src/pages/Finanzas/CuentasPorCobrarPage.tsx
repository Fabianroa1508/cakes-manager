import { useEffect, useState } from "react";

import { getVentasPendientes, registrarAbono } from "../../services/ventas.service";
import { formatCurrency } from "../../utils/currency";
import AbonoDialog from "../../components/ventas/AbonoDialog";

export default function CuentasPorCobrarPage() {
  const [ventas, setVentas] = useState<any[]>([]);
  const [ventaSeleccionada, setVentaSeleccionada] = useState<any>(null);
  const [dialogVisible, setDialogVisible] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await getVentasPendientes();
      setVentas(data);
    } catch {
      setError("No se pudieron cargar las cuentas por cobrar.");
    }
  };

  const handleAbrirAbono = (venta: any) => {
    setVentaSeleccionada(venta);
    setError(null);
    setDialogVisible(true);
  };

  const handleCerrarAbono = () => {
    setDialogVisible(false);
    setVentaSeleccionada(null);
    setError(null);
  };

  // AbonoDialog ahora entrega valor Y cuenta_financiera_id
  const handleGuardarAbono = async (valor: number, cuenta_financiera_id: string) => {
    await registrarAbono({
      venta_id: ventaSeleccionada.id,
      cuenta_financiera_id,
      valor,
    });

    handleCerrarAbono();
    await loadData();
  };

  return (
    <div>
      <h1>Cuentas por Cobrar</h1>

      <p style={{ color: "#64748b", marginBottom: "20px" }}>
        Clientes con pagos pendientes
      </p>

      {error && (
        <div
          style={{
            background: "#fee2e2",
            color: "#b91c1c",
            borderRadius: "8px",
            padding: "12px 16px",
            marginBottom: "16px",
            fontSize: "14px",
          }}
        >
          {error}
        </div>
      )}

      <table
        style={{
          width: "100%",
          background: "white",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Fecha</th>
            <th>Total</th>
            <th>Pagado</th>
            <th>Pendiente</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {ventas.map((v) => (
            <tr key={v.id}>
              <td>{v.nombre_cliente}</td>

              <td>
                {new Date(v.fecha_venta).toLocaleDateString("es-CO")}
              </td>

              <td>{formatCurrency(v.valor_total)}</td>
              <td>{formatCurrency(v.valor_pagado)}</td>
              <td>{formatCurrency(v.saldo_pendiente)}</td>

              <td>
                <span
                  style={{
                    padding: "2px 10px",
                    borderRadius: "999px",
                    fontSize: "12px",
                    fontWeight: 600,
                    background:
                      v.estado_pago === "PAGADA" ? "#dcfce7" : "#fef9c3",
                    color:
                      v.estado_pago === "PAGADA" ? "#166534" : "#854d0e",
                  }}
                >
                  {v.estado_pago}
                </span>
              </td>

              <td>
                {v.estado_pago !== "PAGADA" && (
                  <button
                    onClick={() => handleAbrirAbono(v)}
                    style={{
                      background: "#16a34a",
                      color: "white",
                      border: "none",
                      borderRadius: "8px",
                      padding: "6px 14px",
                      cursor: "pointer",
                      fontWeight: 600,
                      fontSize: "13px",
                    }}
                  >
                    💵 Abonar
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <AbonoDialog
        visible={dialogVisible}
        venta={ventaSeleccionada}
        onClose={handleCerrarAbono}
        onSave={handleGuardarAbono}
      />
    </div>
  );
}