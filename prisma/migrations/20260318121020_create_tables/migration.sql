-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Equipament" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "description" TEXT NOT NULL,
    "serial" TEXT NOT NULL,
    "locationId" TEXT NOT NULL,
    CONSTRAINT "Equipament_locationId_fkey" FOREIGN KEY ("locationId") REFERENCES "Location" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Equipament" ("description", "id", "locationId", "serial") SELECT "description", "id", "locationId", "serial" FROM "Equipament";
DROP TABLE "Equipament";
ALTER TABLE "new_Equipament" RENAME TO "Equipament";
CREATE UNIQUE INDEX "Equipament_serial_key" ON "Equipament"("serial");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
