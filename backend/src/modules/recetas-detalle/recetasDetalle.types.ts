export interface CreateRecetaDetalleDTO {
  receta_id: string;
  insumo_id: string;
  cantidad: number;
}

export type CreateRecetaDetalleBulkDTO =
  CreateRecetaDetalleDTO[];