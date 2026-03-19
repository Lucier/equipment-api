import { Global, Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'

import { PrismaModule } from './prisma/prisma.module'
import { EquipmentModule } from './modules/equipments/equipment.module'
import { LocationModule } from './modules/locations/location.module'

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    EquipmentModule,
    LocationModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
