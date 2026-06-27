/*
  Warnings:

  - You are about to drop the column `insumo_id` on the `tbl_recetas` table. All the data in the column will be lost.
  - You are about to alter the column `cantidad_base` on the `tbl_recetas` table. The data in that column could be lost. The data in that column will be cast from `Decimal(12,2)` to `Integer`.
  - Added the required column `nombre` to the `tbl_recetas` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "tbl_recetas" DROP CONSTRAINT "tbl_recetas_insumo_id_fkey";

-- AlterTable
ALTER TABLE "tbl_recetas" DROP COLUMN "insumo_id",
ADD COLUMN     "activo" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "nombre" TEXT NOT NULL,
ALTER COLUMN "cantidad_base" SET DATA TYPE INTEGER;

-- CreateTable
CREATE TABLE "tbl_recetas_detalle" (
    "id" TEXT NOT NULL,
    "receta_id" TEXT NOT NULL,
    "insumo_id" TEXT NOT NULL,
    "cantidad" DECIMAL(12,2) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tbl_recetas_detalle_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "tbl_recetas_detalle" ADD CONSTRAINT "tbl_recetas_detalle_receta_id_fkey" FOREIGN KEY ("receta_id") REFERENCES "tbl_recetas"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tbl_recetas_detalle" ADD CONSTRAINT "tbl_recetas_detalle_insumo_id_fkey" FOREIGN KEY ("insumo_id") REFERENCES "tbl_insumos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
