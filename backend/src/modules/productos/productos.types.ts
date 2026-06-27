export interface CreateProductoDTO {
  nombre: string;
  descripcion?: string;
  categoria: string;
  tipo_producto: string;

  precio_unitario: number;

  aplica_promocion?: boolean;
  cantidad_promocion?: number;
  valor_promocion?: number;

  vida_util_dias?: number;
}