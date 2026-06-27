-- CreateTable
CREATE TABLE "tbl_movimientos_inventario" (
    "id" TEXT NOT NULL,
    "insumo_id" TEXT NOT NULL,
    "tipo_movimiento" TEXT NOT NULL,
    "cantidad" DECIMAL(12,2) NOT NULL,
    "stock_anterior" DECIMAL(12,2) NOT NULL,
    "stock_nuevo" DECIMAL(12,2) NOT NULL,
    "referencia" TEXT,
    "observaciones" TEXT,
    "fecha_movimiento" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tbl_movimientos_inventario_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "tbl_movimientos_inventario" ADD CONSTRAINT "tbl_movimientos_inventario_insumo_id_fkey" FOREIGN KEY ("insumo_id") REFERENCES "tbl_insumos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
