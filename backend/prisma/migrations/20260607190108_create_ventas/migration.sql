-- CreateTable
CREATE TABLE "tbl_ventas" (
    "id" TEXT NOT NULL,
    "fecha_venta" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "valor_total" DECIMAL(12,2) NOT NULL,
    "observaciones" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tbl_ventas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tbl_ventas_detalle" (
    "id" TEXT NOT NULL,
    "venta_id" TEXT NOT NULL,
    "producto_id" TEXT NOT NULL,
    "lote_id" TEXT NOT NULL,
    "cantidad" INTEGER NOT NULL,
    "precio_unitario" DECIMAL(12,2) NOT NULL,
    "valor_total" DECIMAL(12,2) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tbl_ventas_detalle_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "tbl_ventas_detalle" ADD CONSTRAINT "tbl_ventas_detalle_venta_id_fkey" FOREIGN KEY ("venta_id") REFERENCES "tbl_ventas"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tbl_ventas_detalle" ADD CONSTRAINT "tbl_ventas_detalle_producto_id_fkey" FOREIGN KEY ("producto_id") REFERENCES "tbl_productos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tbl_ventas_detalle" ADD CONSTRAINT "tbl_ventas_detalle_lote_id_fkey" FOREIGN KEY ("lote_id") REFERENCES "tbl_lotes_produccion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
