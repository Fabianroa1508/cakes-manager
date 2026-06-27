/*
  Warnings:

  - A unique constraint covering the columns `[nombre]` on the table `tbl_recetas` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[receta_id,insumo_id]` on the table `tbl_recetas_detalle` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "tbl_recetas_nombre_key" ON "tbl_recetas"("nombre");

-- CreateIndex
CREATE UNIQUE INDEX "tbl_recetas_detalle_receta_id_insumo_id_key" ON "tbl_recetas_detalle"("receta_id", "insumo_id");
