import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { getVentas } from "../../services/ventas.service";
import { formatCurrency } from "../../utils/currency";

interface Producto { id: string; nombre: string; }
interface Detalle {
  id: string;
  producto_id: string;
  producto: Producto;
  cantidad: number;
  precio_unitario: string;
  valor_total: string;
}
interface Venta {
  id: string;
  nombre_cliente: string;
  fecha_venta: string;
  valor_total: string;
  valor_pagado: string;
  saldo_pendiente: string;
  estado_pago: string;
  observaciones: string | null;
  detalles: Detalle[];
}

// Grupo: cliente + fecha → todas sus ventas de ese día
interface GrupoVenta {
  key: string;
  nombre_cliente: string;
  fecha: string; // YYYY-MM-DD
  fechaDisplay: string;
  valor_total: number;
  valor_pagado: number;
  saldo_pendiente: number;
  estado_pago: string;
  unidades: number;
  ventas: Venta[];
}

const ESTADO_CFG: Record<string, { label: string; bg: string; color: string }> = {
  PAGADA:    { label: "Pagada",    bg: "#dcfce7", color: "#15803d" },
  PAGADO:    { label: "Pagada",    bg: "#dcfce7", color: "#15803d" },
  PENDIENTE: { label: "Pendiente", bg: "#fef9c3", color: "#854d0e" },
  ABONADO:   { label: "Abonado",   bg: "#dbeafe", color: "#1e40af" },
};

function estadoBadge(estado: string) {
  const cfg = ESTADO_CFG[estado] ?? { label: estado, bg: "#f1f5f9", color: "#475569" };
  return (
    <span style={{ padding: "2px 10px", borderRadius: 999, fontSize: 11, fontWeight: 600, background: cfg.bg, color: cfg.color }}>
      {cfg.label}
    </span>
  );
}

function normalizar(estado: string) {
  return estado === "PAGADO" ? "PAGADA" : estado;
}

function fechaStr(iso: string) {
  return iso.slice(0, 10); // YYYY-MM-DD sin zona horaria
}

function fechaDisplay(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split("-");
  return `${d}/${m}/${y}`;
}

function estadoGrupo(ventas: Venta[]): string {
  const estados = ventas.map(v => normalizar(v.estado_pago));
  if (estados.every(e => e === "PAGADA")) return "PAGADA";
  if (estados.every(e => e === "PENDIENTE")) return "PENDIENTE";
  return "ABONADO";
}

const FILTROS = [
  { key: "TODOS",    label: "Todos"      },
  { key: "PAGADA",   label: "Pagadas"    },
  { key: "ABONADO",  label: "Abonadas"   },
  { key: "PENDIENTE",label: "Pendientes" },
];

type SortKey = "fecha" | "nombre_cliente" | "valor_total" | "estado_pago";
type SortDir = "asc" | "desc";

function hoy() { return new Date().toISOString().slice(0, 10); }
function haceN(n: number) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}

export default function VentasPage() {
  const [ventas, setVentas]             = useState<Venta[]>([]);
  const [busqueda, setBusqueda]         = useState("");
  const [filtroEstado, setFiltroEstado] = useState("TODOS");
  const [loading, setLoading]           = useState(true);
  const [sortKey, setSortKey]           = useState<SortKey>("fecha");
  const [sortDir, setSortDir]           = useState<SortDir>("desc");
  const [grupoDetalle, setGrupoDetalle] = useState<GrupoVenta | null>(null);
  const [fechaDesde, setFechaDesde]     = useState(haceN(30));
  const [fechaHasta, setFechaHasta]     = useState(hoy());

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    setLoading(true);
    try { setVentas(await getVentas()); }
    finally { setLoading(false); }
  };

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("asc"); }
  };

  const sortIcon = (key: SortKey) => {
    if (sortKey !== key) return <i className="ti ti-selector" style={{ opacity: 0.3, marginLeft: 4 }} />;
    return sortDir === "asc"
      ? <i className="ti ti-chevron-up" style={{ marginLeft: 4 }} />
      : <i className="ti ti-chevron-down" style={{ marginLeft: 4 }} />;
  };

  // Agrupar ventas por cliente + fecha
  const grupos = useMemo<GrupoVenta[]>(() => {
    const map = new Map<string, Venta[]>();
    ventas.forEach(v => {
      const key = `${v.nombre_cliente}__${fechaStr(v.fecha_venta)}`;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(v);
    });
    return Array.from(map.entries()).map(([key, vs]) => {
      const fecha = fechaStr(vs[0].fecha_venta);
      return {
        key,
        nombre_cliente: vs[0].nombre_cliente,
        fecha,
        fechaDisplay: fechaDisplay(vs[0].fecha_venta),
        valor_total:     vs.reduce((s, v) => s + Number(v.valor_total), 0),
        valor_pagado:    vs.reduce((s, v) => s + Number(v.valor_pagado), 0),
        saldo_pendiente: vs.reduce((s, v) => s + Number(v.saldo_pendiente), 0),
        estado_pago:     estadoGrupo(vs),
        unidades:        vs.reduce((s, v) => s + v.detalles.reduce((ss, d) => ss + Number(d.cantidad), 0), 0),
        ventas: vs,
      };
    });
  }, [ventas]);

  const gruposFiltrados = useMemo(() => {
    return grupos
      .filter(g => {
        const matchBusqueda = g.nombre_cliente.toLowerCase().includes(busqueda.toLowerCase());
        const matchEstado   = filtroEstado === "TODOS" || g.estado_pago === filtroEstado;
        const matchDesde    = g.fecha >= fechaDesde;
        const matchHasta    = g.fecha <= fechaHasta;
        return matchBusqueda && matchEstado && matchDesde && matchHasta;
      })
      .sort((a, b) => {
        let va: any, vb: any;
        if (sortKey === "fecha")          { va = a.fecha;                    vb = b.fecha; }
        else if (sortKey === "nombre_cliente") { va = a.nombre_cliente.toLowerCase(); vb = b.nombre_cliente.toLowerCase(); }
        else if (sortKey === "valor_total")    { va = a.valor_total;               vb = b.valor_total; }
        else if (sortKey === "estado_pago")    { va = a.estado_pago;               vb = b.estado_pago; }
        if (va < vb) return sortDir === "asc" ? -1 : 1;
        if (va > vb) return sortDir === "asc" ? 1 : -1;
        return 0;
      });
  }, [grupos, busqueda, filtroEstado, fechaDesde, fechaHasta, sortKey, sortDir]);

  const totalFiltrado = gruposFiltrados.reduce((s, g) => s + g.valor_total, 0);

  // Separadores de fecha
  let lastFecha = "";

  return (
    <div>
      {/* Encabezado */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 600, color: "#0f172a" }}>Ventas</h1>
          <p style={{ fontSize: 13, color: "#64748b", marginTop: 2 }}>{grupos.length} registros · {ventas.length} transacciones</p>
        </div>
        <Link to="/ventas/nueva" style={{
          display: "flex", alignItems: "center", gap: 6, background: "#1e40af", color: "#fff",
          border: "none", borderRadius: 8, padding: "8px 16px", fontWeight: 600, fontSize: 13,
        }}>
          <i className="ti ti-plus" />Nueva Venta
        </Link>
      </div>

      {/* Filtro de fechas */}
      <div style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.08)", borderRadius: 10, padding: "14px 18px", marginBottom: 12 }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 10 }}>
          <i className="ti ti-calendar" style={{ marginRight: 5 }} />Rango de fechas
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <label style={{ fontSize: 12, color: "#374151", fontWeight: 500 }}>Desde</label>
            <input type="date" value={fechaDesde} onChange={e => setFechaDesde(e.target.value)}
              style={{ fontSize: 12, padding: "5px 10px" }} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <label style={{ fontSize: 12, color: "#374151", fontWeight: 500 }}>Hasta</label>
            <input type="date" value={fechaHasta} onChange={e => setFechaHasta(e.target.value)}
              style={{ fontSize: 12, padding: "5px 10px" }} />
          </div>
          <div style={{ display: "flex", gap: 6, marginLeft: "auto" }}>
            {[
              { label: "Hoy",       desde: hoy(),      hasta: hoy()      },
              { label: "7 días",    desde: haceN(7),   hasta: hoy()      },
              { label: "30 días",   desde: haceN(30),  hasta: hoy()      },
              { label: "Todo",      desde: "2020-01-01", hasta: hoy()    },
            ].map(p => (
              <button key={p.label}
                onClick={() => { setFechaDesde(p.desde); setFechaHasta(p.hasta); }}
                style={{
                  padding: "4px 10px", borderRadius: 6, fontSize: 11, fontWeight: 500, cursor: "pointer",
                  border: "1px solid",
                  borderColor: fechaDesde === p.desde && fechaHasta === p.hasta ? "#1e40af" : "#e2e8f0",
                  background:  fechaDesde === p.desde && fechaHasta === p.hasta ? "#dbeafe" : "#fff",
                  color:       fechaDesde === p.desde && fechaHasta === p.hasta ? "#1e40af" : "#64748b",
                }}
              >{p.label}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Filtros de estado y búsqueda */}
      <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
          <i className="ti ti-search" style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "#94a3b8", fontSize: 14 }} />
          <input type="text" placeholder="Buscar cliente..." value={busqueda}
            onChange={e => setBusqueda(e.target.value)} style={{ width: "100%", paddingLeft: 32 }} />
        </div>
        {FILTROS.map(f => (
          <button key={f.key} onClick={() => setFiltroEstado(f.key)} style={{
            padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: 500, cursor: "pointer",
            border: "1px solid",
            borderColor: filtroEstado === f.key ? "#1e40af" : "#e2e8f0",
            background:  filtroEstado === f.key ? "#dbeafe" : "#fff",
            color:       filtroEstado === f.key ? "#1e40af" : "#64748b",
          }}>{f.label}</button>
        ))}
        <span style={{ marginLeft: "auto", fontSize: 12, color: "#64748b" }}>
          {gruposFiltrados.length} clientes · Total: <strong>{formatCurrency(totalFiltrado)}</strong>
        </span>
      </div>

      {/* Tabla */}
      <div style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.08)", borderRadius: 10, overflow: "hidden" }}>
        {loading ? (
          <div style={{ padding: 40, textAlign: "center", color: "#94a3b8", fontSize: 13 }}>Cargando ventas...</div>
        ) : gruposFiltrados.length === 0 ? (
          <div style={{ padding: 40, textAlign: "center", color: "#94a3b8", fontSize: 13 }}>No se encontraron ventas.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th onClick={() => handleSort("nombre_cliente")} style={{ cursor: "pointer", userSelect: "none" }}>
                  Cliente {sortIcon("nombre_cliente")}
                </th>
                <th onClick={() => handleSort("fecha")} style={{ cursor: "pointer", userSelect: "none" }}>
                  Fecha {sortIcon("fecha")}
                </th>
                <th>Unidades</th>
                <th style={{ textAlign: "right", cursor: "pointer", userSelect: "none" }} onClick={() => handleSort("valor_total")}>
                  Total {sortIcon("valor_total")}
                </th>
                <th style={{ textAlign: "right" }}>Pagado</th>
                <th style={{ textAlign: "right" }}>Pendiente</th>
                <th onClick={() => handleSort("estado_pago")} style={{ cursor: "pointer", userSelect: "none" }}>
                  Estado {sortIcon("estado_pago")}
                </th>
              </tr>
            </thead>
            <tbody>
              {gruposFiltrados.map(g => {
                const showSep = sortKey === "fecha" && g.fechaDisplay !== lastFecha;
                if (showSep) lastFecha = g.fechaDisplay;

                return (
                  <>
                    {showSep && (
                      <tr key={`sep-${g.key}`}>
                        <td colSpan={7} style={{
                          background: "#1e40af",
                          padding: "7px 14px",
                          fontSize: 11,
                          fontWeight: 700,
                          color: "#ffffff",
                          letterSpacing: "0.06em",
                          textTransform: "uppercase",
                        }}>
                          {g.fechaDisplay}
                        </td>
                      </tr>
                    )}
                    <tr key={g.key} onClick={() => setGrupoDetalle(g)} style={{ cursor: "pointer" }}>
                      <td style={{ fontWeight: 500 }}>{g.nombre_cliente}</td>
                      <td style={{ color: "#64748b" }}>{g.fechaDisplay}</td>
                      <td style={{ color: "#64748b" }}>{g.unidades} unidad{g.unidades !== 1 ? "es" : ""}</td>
                      <td style={{ textAlign: "right", fontWeight: 500 }}>{formatCurrency(g.valor_total)}</td>
                      <td style={{ textAlign: "right", color: "#15803d" }}>{formatCurrency(g.valor_pagado)}</td>
                      <td style={{ textAlign: "right", color: g.saldo_pendiente > 0 ? "#b91c1c" : "#94a3b8" }}>
                        {formatCurrency(g.saldo_pendiente)}
                      </td>
                      <td>{estadoBadge(g.estado_pago)}</td>
                    </tr>
                  </>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal detalle de grupo */}
      {grupoDetalle && (
        <div className="modal-overlay" onClick={() => setGrupoDetalle(null)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ minWidth: 520, maxWidth: 640 }}>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16, paddingBottom: 14, borderBottom: "1px solid rgba(0,0,0,0.08)" }}>
              <div>
                <h2 style={{ fontSize: 16, fontWeight: 600, margin: 0 }}>{grupoDetalle.nombre_cliente}</h2>
                <p style={{ fontSize: 12, color: "#64748b", marginTop: 3 }}>{grupoDetalle.fechaDisplay}</p>
              </div>
              {estadoBadge(grupoDetalle.estado_pago)}
            </div>

            {/* Detalle por venta */}
            {grupoDetalle.ventas.map((v, vi) => (
              <div key={v.id} style={{ marginBottom: 12 }}>
                {grupoDetalle.ventas.length > 1 && (
                  <div style={{ fontSize: 11, fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>
                    Venta {vi + 1}
                  </div>
                )}
                <table style={{ width: "100%", fontSize: 13 }}>
                  <thead>
                    <tr>
                      <th style={{ textAlign: "left", paddingBottom: 6, color: "#94a3b8", fontSize: 11, fontWeight: 600, textTransform: "uppercase" }}>Producto</th>
                      <th style={{ textAlign: "center", paddingBottom: 6, color: "#94a3b8", fontSize: 11, fontWeight: 600, textTransform: "uppercase" }}>Cant.</th>
                      <th style={{ textAlign: "right", paddingBottom: 6, color: "#94a3b8", fontSize: 11, fontWeight: 600, textTransform: "uppercase" }}>P. Unit.</th>
                      <th style={{ textAlign: "right", paddingBottom: 6, color: "#94a3b8", fontSize: 11, fontWeight: 600, textTransform: "uppercase" }}>Subtotal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {v.detalles.map(d => (
                      <tr key={d.id} style={{ borderTop: "1px solid rgba(0,0,0,0.05)" }}>
                        <td style={{ padding: "7px 0" }}>{d.producto?.nombre ?? d.producto_id}</td>
                        <td style={{ textAlign: "center" }}>{d.cantidad}</td>
                        <td style={{ textAlign: "right", color: "#64748b" }}>{formatCurrency(d.precio_unitario)}</td>
                        <td style={{ textAlign: "right", fontWeight: 500 }}>{formatCurrency(d.valor_total)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}

            {/* Resumen total del grupo */}
            <div style={{ background: "#f8fafc", borderRadius: 8, padding: "12px 14px", display: "flex", flexDirection: "column", gap: 5, marginTop: 4 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                <span style={{ color: "#64748b" }}>Total</span>
                <span style={{ fontWeight: 600 }}>{formatCurrency(grupoDetalle.valor_total)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                <span style={{ color: "#64748b" }}>Pagado</span>
                <span style={{ color: "#15803d", fontWeight: 500 }}>{formatCurrency(grupoDetalle.valor_pagado)}</span>
              </div>
              {grupoDetalle.saldo_pendiente > 0 && (
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                  <span style={{ color: "#64748b" }}>Pendiente</span>
                  <span style={{ color: "#b91c1c", fontWeight: 500 }}>{formatCurrency(grupoDetalle.saldo_pendiente)}</span>
                </div>
              )}
            </div>

            <div style={{ marginTop: 16, display: "flex", justifyContent: "flex-end" }}>
              <button onClick={() => setGrupoDetalle(null)}
                style={{ padding: "7px 18px", border: "1px solid #e2e8f0", background: "#fff", color: "#64748b", fontWeight: 500, borderRadius: 8, cursor: "pointer" }}>
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}