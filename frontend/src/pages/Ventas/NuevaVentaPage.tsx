import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { crearVenta, getProductos, getCuentasFinancieras, calcularVenta } from "../../services/ventas.service";
import { formatCurrency } from "../../utils/currency";
import { useParams } from "react-router-dom";

interface Producto {
  id: string;
  nombre: string;
  precio_unitario: string;
  aplica_promocion: boolean;
}

interface CuentaFinanciera {
  id: string;
  nombre: string;
}

interface LineaDetalle {
  producto_id: string;
  cantidad: string; // string para control de input
}

interface Calculo {
  subtotal: number;
  descuento: number;
  total: number;
}

type TipoPago = "completo" | "parcial" | "sinpago";

const TIPOS_PAGO: { v: TipoPago; label: string }[] = [
  { v: "completo", label: "Completo" },
  { v: "parcial",  label: "Parcial"  },
  { v: "sinpago",  label: "Sin pago" },
];

function hoy(): string {
  return new Date().toISOString().slice(0, 10);
}

export default function NuevaVentaPage() {
  const navigate = useNavigate();

  const [productos, setProductos]       = useState<Producto[]>([]);
  const [cuentas, setCuentas]           = useState<CuentaFinanciera[]>([]);
  const [loading, setLoading]           = useState(false);
  const [error, setError]               = useState<string | null>(null);
  const [calculo, setCalculo]           = useState<Calculo | null>(null);
  const [calculando, setCalculando]     = useState(false);

  const [nombreCliente, setNombreCliente]   = useState("");
  const [cuentaId, setCuentaId]             = useState("");
  const [observaciones, setObservaciones]   = useState("");
  const [tipoPago, setTipoPago]             = useState<TipoPago>("completo");
  const [valorPagadoStr, setValorPagadoStr] = useState("");
  const [fechaVenta, setFechaVenta]         = useState(hoy());
  const [lineas, setLineas]                 = useState<LineaDetalle[]>([
    { producto_id: "", cantidad: "1" },
  ]);

  useEffect(() => {
    Promise.all([getProductos(), getCuentasFinancieras()]).then(([prods, ctas]) => {
      setProductos(prods);
      setCuentas(ctas);
      if (prods.length > 0) setLineas([{ producto_id: prods[0].id, cantidad: "1" }]);
      if (ctas.length > 0)  setCuentaId(ctas[0].id);
    });
  }, []);

  const recalcular = useCallback(async (nombre: string, detalle: LineaDetalle[]) => {
    const detalleValido = detalle
      .filter(l => l.producto_id && Number(l.cantidad) > 0)
      .map(l => ({ producto_id: l.producto_id, cantidad: Number(l.cantidad) }));

    if (!nombre.trim() || detalleValido.length === 0) {
      setCalculo(null);
      return;
    }
    setCalculando(true);
    try {
      const resultado = await calcularVenta(nombre.trim(), detalleValido);
      setCalculo({
        subtotal:  Number(resultado.subtotal),
        descuento: Number(resultado.descuento),
        total:     Number(resultado.total),
      });
    } catch {
      setCalculo(null);
    } finally {
      setCalculando(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => recalcular(nombreCliente, lineas), 500);
    return () => clearTimeout(timer);
  }, [nombreCliente, lineas, recalcular]);

  const agregarLinea = () =>
    setLineas(prev => [...prev, { producto_id: productos[0]?.id ?? "", cantidad: "1" }]);

  const quitarLinea = (idx: number) =>
    setLineas(prev => prev.filter((_, i) => i !== idx));

  const actualizarProducto = (idx: number, producto_id: string) =>
    setLineas(prev => prev.map((l, i) => i === idx ? { ...l, producto_id } : l));

  const actualizarCantidad = (idx: number, raw: string) => {
    // solo dígitos
    const solo = raw.replace(/\D/g, "");
    setLineas(prev => prev.map((l, i) => i === idx ? { ...l, cantidad: solo } : l));
  };

  const getProducto = (id: string) => productos.find(p => p.id === id);

  const handleGuardar = async () => {
    if (!nombreCliente.trim()) { setError("El nombre del cliente es obligatorio."); return; }

    const detallesValidos = lineas.filter(l => l.producto_id && Number(l.cantidad) > 0);
    if (detallesValidos.length === 0) {
      setError("Agrega al menos un producto con cantidad mayor a cero."); return;
    }

    let valorPagado: number | undefined;
    if (tipoPago === "completo") {
      valorPagado = undefined;
    } else if (tipoPago === "sinpago") {
      valorPagado = 0;
    } else {
      valorPagado = Number(valorPagadoStr.replace(/\./g, "").replace(",", "."));
      if (!valorPagadoStr || valorPagado <= 0) {
        setError("Ingresa el valor pagado."); return;
      }
    }

    setError(null);
    setLoading(true);
    try {
      await crearVenta({
        nombre_cliente:       nombreCliente.trim(),
        cuenta_financiera_id: tipoPago !== "sinpago" ? (cuentaId || undefined) : undefined,
        valor_pagado:         valorPagado,
        fecha_venta:          fechaVenta,
        observaciones:        observaciones.trim() || undefined,
        detalles:             detallesValidos.map(l => ({
          producto_id: l.producto_id,
          cantidad:    Number(l.cantidad),
        })),
      });
      navigate("/ventas");
    } catch (e: any) {
      setError(e?.response?.data?.message ?? "Error al registrar la venta.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 720 }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 20, fontWeight: 600, color: "#0f172a" }}>Nueva Venta</h1>
        <p style={{ fontSize: 13, color: "#64748b", marginTop: 2 }}>Completa los datos para registrar la venta</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>

        {/* Cliente */}
        <div style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.08)", borderRadius: 10, padding: "18px 20px" }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 14 }}>
            <i className="ti ti-user" aria-hidden="true" style={{ marginRight: 5 }} />Cliente
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 500, color: "#374151", display: "block", marginBottom: 5 }}>Nombre del cliente *</label>
              <input type="text" placeholder="Ej: Fabian Roa" value={nombreCliente}
                onChange={e => setNombreCliente(e.target.value)} style={{ width: "100%" }} />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 500, color: "#374151", display: "block", marginBottom: 5 }}>Fecha de venta</label>
              <input type="date" value={fechaVenta}
                onChange={e => setFechaVenta(e.target.value)} style={{ width: "100%" }} />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 500, color: "#374151", display: "block", marginBottom: 5 }}>Observaciones</label>
              <input type="text" placeholder="Opcional" value={observaciones}
                onChange={e => setObservaciones(e.target.value)} style={{ width: "100%" }} />
            </div>
          </div>
        </div>

        {/* Productos */}
        <div style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.08)", borderRadius: 10, padding: "18px 20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              <i className="ti ti-package" aria-hidden="true" style={{ marginRight: 5 }} />Productos
            </div>
            <button onClick={agregarLinea}
              style={{ background: "transparent", border: "1px solid #e2e8f0", color: "#1e40af", padding: "4px 12px", fontSize: 12, fontWeight: 500, borderRadius: 6, cursor: "pointer" }}>
              <i className="ti ti-plus" aria-hidden="true" style={{ marginRight: 4 }} />Agregar línea
            </button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 80px 110px 32px", gap: 8, marginBottom: 6 }}>
            <span style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600 }}>PRODUCTO</span>
            <span style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600, textAlign: "center" }}>CANT.</span>
            <span style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600, textAlign: "right" }}>PRECIO</span>
            <span />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {lineas.map((linea, idx) => {
              const prod = getProducto(linea.producto_id);
              const cant = Number(linea.cantidad) || 0;
              return (
                <div key={idx} style={{ display: "grid", gridTemplateColumns: "1fr 80px 110px 32px", gap: 8, alignItems: "center" }}>
                  <select value={linea.producto_id}
                    onChange={e => actualizarProducto(idx, e.target.value)}
                    style={{ width: "100%" }}>
                    {productos.map(p => (
                      <option key={p.id} value={p.id}>{p.nombre}{p.aplica_promocion ? " ★" : ""}</option>
                    ))}
                  </select>

                  <input
                    type="text"
                    inputMode="numeric"
                    value={linea.cantidad}
                    onChange={e => actualizarCantidad(idx, e.target.value)}
                    onFocus={e => e.target.select()}
                    style={{ width: "100%", textAlign: "center" }}
                  />

                  <div style={{ textAlign: "right", fontSize: 13, color: "#64748b" }}>
                    {prod && cant > 0 ? formatCurrency(Number(prod.precio_unitario) * cant) : "—"}
                    {prod?.aplica_promocion && <div style={{ fontSize: 10, color: "#1e40af" }}>aplica promo ★</div>}
                  </div>

                  <button onClick={() => quitarLinea(idx)} disabled={lineas.length === 1}
                    style={{ background: "transparent", border: "none", color: "#94a3b8", padding: 4, fontSize: 16, cursor: "pointer" }}>
                    <i className="ti ti-x" aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>

          <div style={{ borderTop: "1px solid rgba(0,0,0,0.06)", marginTop: 14, paddingTop: 12 }}>
            {calculando ? (
              <div style={{ textAlign: "right", fontSize: 12, color: "#94a3b8" }}>Calculando...</div>
            ) : calculo ? (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
                <div style={{ fontSize: 12, color: "#64748b" }}>Subtotal: <strong>{formatCurrency(calculo.subtotal)}</strong></div>
                {calculo.descuento > 0 && (
                  <div style={{ fontSize: 12, color: "#15803d" }}>Descuento promo: <strong>− {formatCurrency(calculo.descuento)}</strong></div>
                )}
                <div style={{ fontSize: 20, fontWeight: 700, color: "#0f172a", marginTop: 4 }}>
                  Total: {formatCurrency(calculo.total)}
                </div>
              </div>
            ) : (
              <div style={{ textAlign: "right", fontSize: 12, color: "#94a3b8" }}>
                Ingresa el nombre del cliente para calcular el total con promociones
              </div>
            )}
          </div>
        </div>

        {/* Pago */}
        <div style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.08)", borderRadius: 10, padding: "18px 20px" }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 14 }}>
            <i className="ti ti-wallet" aria-hidden="true" style={{ marginRight: 5 }} />Pago
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>

            <div>
              <label style={{ fontSize: 12, fontWeight: 500, color: "#374151", display: "block", marginBottom: 5 }}>Tipo de pago</label>
              <div style={{ display: "flex", gap: 6 }}>
                {TIPOS_PAGO.map(opt => (
                  <button key={opt.v} onClick={() => setTipoPago(opt.v)}
                    style={{
                      flex: 1, padding: "7px 0", fontSize: 12, fontWeight: 500,
                      border: "1px solid", borderRadius: 8, cursor: "pointer",
                      borderColor: tipoPago === opt.v ? "#1e40af" : "#e2e8f0",
                      background:  tipoPago === opt.v ? "#dbeafe" : "#fff",
                      color:       tipoPago === opt.v ? "#1e40af" : "#64748b",
                    }}>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {tipoPago !== "sinpago" && (
              <div>
                <label style={{ fontSize: 12, fontWeight: 500, color: "#374151", display: "block", marginBottom: 5 }}>Cuenta financiera</label>
                <select value={cuentaId} onChange={e => setCuentaId(e.target.value)} style={{ width: "100%" }}>
                  {cuentas.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                </select>
              </div>
            )}

            {tipoPago === "parcial" && (
              <div>
                <label style={{ fontSize: 12, fontWeight: 500, color: "#374151", display: "block", marginBottom: 5 }}>Valor pagado</label>
                <input type="text" inputMode="numeric" placeholder="Ej: 5.000"
                  value={valorPagadoStr}
                  onChange={e => {
                    const raw = e.target.value.replace(/\D/g, "");
                    setValorPagadoStr(raw ? Number(raw).toLocaleString("es-CO") : "");
                  }}
                  style={{ width: "100%" }} />
              </div>
            )}

            {tipoPago === "sinpago" && (
              <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 12px", background: "#fef9c3", borderRadius: 8, border: "1px solid #fde68a" }}>
                <i className="ti ti-alert-triangle" aria-hidden="true" style={{ color: "#b45309", fontSize: 16 }} />
                <span style={{ fontSize: 12, color: "#854d0e" }}>La venta quedará registrada como pendiente de pago.</span>
              </div>
            )}
          </div>
        </div>

        {error && (
          <div style={{ background: "#fee2e2", color: "#b91c1c", borderRadius: 8, padding: "10px 14px", fontSize: 13 }}>{error}</div>
        )}

        <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
          <button onClick={() => navigate("/ventas")}
            style={{ padding: "8px 20px", border: "1px solid #e2e8f0", background: "#fff", color: "#64748b", fontWeight: 500, borderRadius: 8, cursor: "pointer" }}>
            Cancelar
          </button>
          <button onClick={handleGuardar} disabled={loading}
            style={{ padding: "8px 24px", border: "none", borderRadius: 8, background: loading ? "#93c5fd" : "#1e40af", color: "#fff", fontWeight: 600, cursor: "pointer" }}>
            {loading ? "Guardando..." : "Registrar venta"}
          </button>
        </div>
      </div>
    </div>
  );
}