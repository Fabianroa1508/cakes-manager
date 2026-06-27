/*
  Warnings:

  - Added the required column `receta_id` to the `tbl_lotes_produccion` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "tbl_recetas_detalle_receta_id_insumo_id_key";

-- AlterTable
ALTER TABLE "tbl_lotes_produccion" ADD COLUMN     "receta_id" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "tbl_lotes_produccion" ADD CONSTRAINT "tbl_lotes_produccion_receta_id_fkey" FOREIGN KEY ("receta_id") REFERENCES "tbl_recetas"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
