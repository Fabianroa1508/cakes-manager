-- CreateTable
CREATE TABLE "tbl_productos" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT,
    "categoria" TEXT NOT NULL,
    "tipo_producto" TEXT NOT NULL,
    "precio_unitario" DECIMAL(12,2) NOT NULL,
    "vida_util_dias" INTEGER NOT NULL DEFAULT 5,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tbl_productos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tbl_insumos" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "unidad_medida" TEXT NOT NULL,
    "stock_actual" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tbl_insumos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tbl_recetas" (
    "id" TEXT NOT NULL,
    "producto_id" TEXT NOT NULL,
    "insumo_id" TEXT NOT NULL,
    "cantidad_base" DECIMAL(12,2) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tbl_recetas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tbl_lotes_produccion" (
    "id" TEXT NOT NULL,
    "codigo_lote" TEXT NOT NULL,
    "producto_id" TEXT NOT NULL,
    "cantidad_producida" INTEGER NOT NULL,
    "cantidad_disponible" INTEGER NOT NULL,
    "fecha_produccion" TIMESTAMP(3) NOT NULL,
    "fecha_vencimiento" TIMESTAMP(3) NOT NULL,
    "observaciones" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tbl_lotes_produccion_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "tbl_lotes_produccion_codigo_lote_key" ON "tbl_lotes_produccion"("codigo_lote");

-- AddForeignKey
ALTER TABLE "tbl_recetas" ADD CONSTRAINT "tbl_recetas_producto_id_fkey" FOREIGN KEY ("producto_id") REFERENCES "tbl_productos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tbl_recetas" ADD CONSTRAINT "tbl_recetas_insumo_id_fkey" FOREIGN KEY ("insumo_id") REFERENCES "tbl_insumos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tbl_lotes_produccion" ADD CONSTRAINT "tbl_lotes_produccion_producto_id_fkey" FOREIGN KEY ("producto_id") REFERENCES "tbl_productos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
