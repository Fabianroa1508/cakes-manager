import { useEffect, useState } from "react";
import { getCuentasFinancieras } from "../../services/ventas.service";

interface CuentaFinanciera {
  id: string;
  nombre: string;
}

interface Props {
  visible: boolean;
  venta: any;
  onClose: () => void;
  onSave: (valor: number, cuenta_financiera_id: string) => Promise<void>;
}

export default function AbonoDialog({
  visible,
  venta,
  onClose,
  onSave,
}: Props) {
  const [valorStr, setValorStr] = useState<string>("");
  const [cuentaId, setCuentaId] = useState<string>("");
  const [cuentas, setCuentas] = useState<CuentaFinanciera[]>([]);
  const [loadingCuentas, setLoadingCuentas] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    if (visible) {
      setValorStr("");
      setCuentaId("");
      setError(null);
      cargarCuentas();
    }
  }, [visible]);

  const cargarCuentas = async () => {
    setLoadingCuentas(true);
    try {
      const data = await getCuentasFinancieras();
      setCuentas(data);
      if (data.length > 0) {
        setCuentaId(data[0].id);
      }
    } catch {
      setError("No se pudieron cargar las cuentas financieras.");
    } finally {
      setLoadingCuentas(false);
    }
  };

  const handleGuardar = async () => {
    const valor = Number(valorStr.replace(/\./g, "").replace(",", "."));

    if (!valorStr || valor <= 0) {
      setError("El valor del abono debe ser mayor a cero.");
      return;
    }
    if (!cuentaId) {
      setError("Debes seleccionar una cuenta financiera.");
      return;
    }
    if (valor > Number(venta.saldo_pendiente)) {
      setError("El abono no puede superar el saldo pendiente.");
      return;
    }

    setError(null);
    setGuardando(true);
    try {
      await onSave(valor, cuentaId);
      setValorStr("");
      setCuentaId("");
    } catch {
      // el error lo maneja el padre
    } finally {
      setGuardando(false);
    }
  };

  if (!visible || !venta) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>💵 Registrar Abono</h2>

        <p>
          <strong>Cliente:</strong> {venta.nombre_cliente}
        </p>

        <p>
          <strong>Saldo pendiente:</strong>{" "}
          ${Number(venta.saldo_pendiente).toLocaleString("es-CO")}
        </p>

        {/* Selector de cuenta financiera */}
        <div style={{ marginTop: "16px" }}>
          <label
            style={{
              display: "block",
              fontSize: "13px",
              fontWeight: 600,
              color: "#374151",
              marginBottom: "6px",
            }}
          >
            Cuenta financiera
          </label>

          {loadingCuentas ? (
            <p style={{ color: "#64748b", fontSize: "13px" }}>
              Cargando cuentas...
            </p>
          ) : (
            <select
              value={cuentaId}
              onChange={(e) => setCuentaId(e.target.value)}
              style={{
                width: "100%",
                padding: "8px 12px",
                borderRadius: "8px",
                border: "1px solid #d1d5db",
                fontSize: "14px",
                background: "white",
              }}
            >
              {cuentas.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* Input de valor */}
        <div style={{ marginTop: "16px" }}>
          <label
            style={{
              display: "block",
              fontSize: "13px",
              fontWeight: 600,
              color: "#374151",
              marginBottom: "6px",
            }}
          >
            Valor del abono
          </label>
          <input
            type="text"
            inputMode="numeric"
            placeholder="Ej: 5.000"
            value={valorStr}
            onChange={(e) => {
              // solo dígitos
              const raw = e.target.value.replace(/\D/g, "");
              if (raw === "") {
                setValorStr("");
                return;
              }
              // formato de miles con punto como separador
              const formatted = Number(raw).toLocaleString("es-CO");
              setValorStr(formatted);
            }}
            style={{
              width: "100%",
              padding: "8px 12px",
              borderRadius: "8px",
              border: "1px solid #d1d5db",
              fontSize: "14px",
              boxSizing: "border-box",
            }}
          />
        </div>

        {/* Error inline */}
        {error && (
          <p
            style={{
              marginTop: "10px",
              color: "#b91c1c",
              fontSize: "13px",
              background: "#fee2e2",
              padding: "8px 12px",
              borderRadius: "6px",
            }}
          >
            {error}
          </p>
        )}

        {/* Botones */}
        <div
          style={{
            marginTop: "20px",
            display: "flex",
            gap: "10px",
            justifyContent: "flex-end",
          }}
        >
          <button
            onClick={onClose}
            disabled={guardando}
            style={{
              padding: "8px 18px",
              borderRadius: "8px",
              border: "1px solid #d1d5db",
              background: "white",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Cancelar
          </button>

          <button
            onClick={handleGuardar}
            disabled={guardando || loadingCuentas}
            style={{
              padding: "8px 18px",
              borderRadius: "8px",
              border: "none",
              background: guardando ? "#86efac" : "#16a34a",
              color: "white",
              cursor: guardando ? "not-allowed" : "pointer",
              fontWeight: 600,
            }}
          >
            {guardando ? "Guardando..." : "Guardar"}
          </button>
        </div>
      </div>
    </div>
  );
}