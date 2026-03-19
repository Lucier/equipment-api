import { Module } from '@nestjs/common'

import { PrismaModule } from '@/prisma/prisma.module'
import { LocationController } from './controllers/location.controller'
import { LocationService } from './services/location.service'
import { LocationRepository } from './repositories/location.repository'

@Module({
  imports: [PrismaModule],
  controllers: [LocationController],
  providers: [LocationService, LocationRepository],
})
export class LocationModule {}
