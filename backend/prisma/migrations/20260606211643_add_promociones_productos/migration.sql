-- AlterTable
ALTER TABLE "tbl_productos" ADD COLUMN     "aplica_promocion" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "cantidad_promocion" INTEGER,
ADD COLUMN     "valor_promocion" DECIMAL(12,2);
