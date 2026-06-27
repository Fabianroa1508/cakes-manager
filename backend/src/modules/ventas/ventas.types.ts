export interface CreateVentaDetalleDTO {
  producto_id: string;
  cantidad: number;
}

export interface CreateVentaDTO {
  nombre_cliente: string;
  cuenta_financiera_id?: string;
  valor_pagado?: number;
  fecha_venta?: string;          // formato YYYY-MM-DD, opcional
  observaciones?: string;
  detalles: CreateVentaDetalleDTO[];
}

export interface RegistrarAbonoDTO {
  venta_id: string;
  cuenta_financiera_id: string;
  valor: number;
  observaciones?: string;
}
