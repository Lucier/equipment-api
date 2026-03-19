import { Body, Controller, Get, Param, Post } from '@nestjs/common'
import { EquipmentService } from '../services/equipment.service'
import { CreateEquipamentDto } from '../dto/create-equipment.dto'

@Controller('equipments')
export class EquipmentController {
  constructor(private readonly service: EquipmentService) {}

  @Post()
  create(@Body() body: CreateEquipamentDto) {
    return this.service.create(body)
  }

  @Get('serial/:serial')
  findBySerial(@Param('serial') serial: string) {
    return this.service.findBySerial(serial)
  }

  @Get()
  findAll() {
    return this.service.findAll()
  }
}
