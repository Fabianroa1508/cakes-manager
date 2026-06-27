export interface SimularProduccionDTO {
  receta_id: string;
  cantidad_deseada: number;
}

export interface ConfirmarProduccionDTO {
  receta_id: string;
  cantidad_producida: number;

  fecha_produccion?: string;
  fecha_vencimiento?: string;

  observaciones?: string;
}