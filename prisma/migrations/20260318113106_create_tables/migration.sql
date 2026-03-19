-- CreateTable
CREATE TABLE "Equipament" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "description" TEXT NOT NULL,
    "serial" INTEGER NOT NULL,
    "locationId" TEXT NOT NULL,
    CONSTRAINT "Equipament_locationId_fkey" FOREIGN KEY ("locationId") REFERENCES "Location" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Location" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "description" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "Equipament_serial_key" ON "Equipament"("serial");
