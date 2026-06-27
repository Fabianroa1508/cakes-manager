-- CreateTable
CREATE TABLE "tbl_lotes_consumo_insumos" (
    "id" TEXT NOT NULL,
    "lote_id" TEXT NOT NULL,
    "insumo_id" TEXT NOT NULL,
    "cantidad" DECIMAL(12,2) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tbl_lotes_consumo_insumos_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "tbl_lotes_consumo_insumos" ADD CONSTRAINT "tbl_lotes_consumo_insumos_lote_id_fkey" FOREIGN KEY ("lote_id") REFERENCES "tbl_lotes_produccion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tbl_lotes_consumo_insumos" ADD CONSTRAINT "tbl_lotes_consumo_insumos_insumo_id_fkey" FOREIGN KEY ("insumo_id") REFERENCES "tbl_insumos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
