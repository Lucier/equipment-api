import { Module } from '@nestjs/common'

import { PrismaModule } from '@/prisma/prisma.module'
import { EquipmentController } from './controllers/Equipment.controller'
import { EquipmentService } from './services/equipment.service'
import { EquipmentRepository } from './repositories/equipment.repository'

@Module({
  imports: [PrismaModule],
  controllers: [EquipmentController],
  providers: [EquipmentService, EquipmentRepository],
})
export class EquipmentModule {}
