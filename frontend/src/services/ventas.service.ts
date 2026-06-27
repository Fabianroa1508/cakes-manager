import { api } from "./api";

export const getVentas = async () => {
  const { data } = await api.get("/ventas");
  return data;
};

export const getVentasPendientes = async () => {
  const { data } = await api.get("/ventas/pendientes");
  return data;
};

export const crearVenta = async (payload: {
  nombre_cliente: string;
  cuenta_financiera_id?: string;
  valor_pagado?: number;
  fecha_venta?: string;
  observaciones?: string;
  detalles: { producto_id: string; cantidad: number }[];
}) => {
  const { data } = await api.post("/ventas", payload);
  return data;
};

export const calcularVenta = async (
  nombre_cliente: string,
  detalles: { producto_id: string; cantidad: number }[]
) => {
  const { data } = await api.post("/ventas/calcular", { nombre_cliente, detalles });
  return data;
};

export const registrarAbono = async (payload: {
  venta_id: string;
  cuenta_financiera_id: string;
  valor: number;
}) => {
  const { data } = await api.post("/ventas/abonos", payload);
  return data;
};

export const getCuentasFinancieras = async () => {
  const { data } = await api.get("/cuentas-financieras");
  return data;
};

export const getProductos = async () => {
  const { data } = await api.get("/productos");
  return data;
};

export const getVenta = async (id: string) => {
  const { data } = await api.get(`/ventas/${id}`);
  return data;
};

export const actualizarVenta = async (
  id: string,
  payload: {
    nombre_cliente: string;
    cuenta_financiera_id?: string;
    valor_pagado?: number;
    fecha_venta?: string;
    observaciones?: string;
    detalles: {
      producto_id: string;
      cantidad: number;
    }[];
  }
) => {
  const { data } = await api.put(
    `/ventas/${id}`,
    payload
  );

  return data;
};