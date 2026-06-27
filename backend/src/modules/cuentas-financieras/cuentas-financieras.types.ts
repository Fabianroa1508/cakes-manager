export interface CreateCuentaFinancieraDTO {

  nombre: string;

  tipo_cuenta: string;

  banco?: string;

  numero_cuenta?: string;

  numero_llave?: string;

  titular?: string;

  saldo_actual?: number;

}