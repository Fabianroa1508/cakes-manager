/*
  Warnings:

  - A unique constraint covering the columns `[nombre]` on the table `tbl_clientes` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `nombre_cliente` to the `tbl_ventas` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "tbl_clientes_telefono_key";

-- AlterTable
ALTER TABLE "tbl_clientes" ALTER COLUMN "telefono" DROP NOT NULL;

-- AlterTable
ALTER TABLE "tbl_ventas" ADD COLUMN     "nombre_cliente" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "tbl_clientes_nombre_key" ON "tbl_clientes"("nombre");
