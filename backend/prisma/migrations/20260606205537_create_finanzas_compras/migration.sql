-- CreateTable
CREATE TABLE "tbl_cuentas_financieras" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "tipo_cuenta" TEXT NOT NULL,
    "banco" TEXT,
    "numero_cuenta" TEXT,
    "numero_llave" TEXT,
    "titular" TEXT,
    "saldo_actual" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tbl_cuentas_financieras_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tbl_movimientos_financieros" (
    "id" TEXT NOT NULL,
    "cuenta_financiera_id" TEXT NOT NULL,
    "tipo_movimiento" TEXT NOT NULL,
    "valor" DECIMAL(12,2) NOT NULL,
    "descripcion" TEXT,
    "referencia" TEXT,
    "fecha_movimiento" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tbl_movimientos_financieros_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tbl_transferencias_financieras" (
    "id" TEXT NOT NULL,
    "cuenta_origen_id" TEXT NOT NULL,
    "cuenta_destino_id" TEXT NOT NULL,
    "valor" DECIMAL(12,2) NOT NULL,
    "observaciones" TEXT,
    "fecha_transferencia" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tbl_transferencias_financieras_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tbl_compras" (
    "id" TEXT NOT NULL,
    "fecha_compra" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "cuenta_financiera_id" TEXT,
    "valor_total" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "observaciones" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tbl_compras_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tbl_detalle_compras" (
    "id" TEXT NOT NULL,
    "compra_id" TEXT NOT NULL,
    "insumo_id" TEXT NOT NULL,
    "cantidad" DECIMAL(12,2) NOT NULL,
    "valor_unitario" DECIMAL(12,2) NOT NULL,
    "valor_total" DECIMAL(12,2) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tbl_detalle_compras_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tbl_egresos" (
    "id" TEXT NOT NULL,
    "cuenta_financiera_id" TEXT,
    "concepto" TEXT NOT NULL,
    "valor" DECIMAL(12,2) NOT NULL,
    "observaciones" TEXT,
    "fecha_egreso" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tbl_egresos_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "tbl_movimientos_financieros" ADD CONSTRAINT "tbl_movimientos_financieros_cuenta_financiera_id_fkey" FOREIGN KEY ("cuenta_financiera_id") REFERENCES "tbl_cuentas_financieras"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tbl_detalle_compras" ADD CONSTRAINT "tbl_detalle_compras_compra_id_fkey" FOREIGN KEY ("compra_id") REFERENCES "tbl_compras"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tbl_detalle_compras" ADD CONSTRAINT "tbl_detalle_compras_insumo_id_fkey" FOREIGN KEY ("insumo_id") REFERENCES "tbl_insumos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
