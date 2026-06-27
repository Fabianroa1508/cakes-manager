export interface CreateCompraDetalleDTO {
  insumo_id: string;
  cantidad: number;
  valor_total: number;
}

export interface CreateCompraDTO {
  cuenta_financiera_id?: string;
  observaciones?: string;

  detalles: CreateCompraDetalleDTO[];
}