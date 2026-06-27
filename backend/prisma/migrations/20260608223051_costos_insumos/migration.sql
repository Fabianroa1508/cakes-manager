-- AlterTable
ALTER TABLE "tbl_insumos" ADD COLUMN     "costo_promedio" DECIMAL(12,2) NOT NULL DEFAULT 0,
ADD COLUMN     "ultimo_costo" DECIMAL(12,2) NOT NULL DEFAULT 0;
