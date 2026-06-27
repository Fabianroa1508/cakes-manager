-- AlterTable
ALTER TABLE "tbl_ventas" ADD COLUMN     "cliente_id" TEXT;

-- CreateTable
CREATE TABLE "tbl_clientes" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "telefono" TEXT NOT NULL,
    "email" TEXT,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tbl_clientes_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "tbl_clientes_telefono_key" ON "tbl_clientes"("telefono");

-- AddForeignKey
ALTER TABLE "tbl_ventas" ADD CONSTRAINT "tbl_ventas_cliente_id_fkey" FOREIGN KEY ("cliente_id") REFERENCES "tbl_clientes"("id") ON DELETE SET NULL ON UPDATE CASCADE;
