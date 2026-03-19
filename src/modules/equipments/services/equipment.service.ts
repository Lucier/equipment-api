import { BadRequestException, Injectable } from '@nestjs/common'
import { EquipmentRepository } from '../repositories/equipment.repository'
import { CreateEquipamentDto } from '../dto/create-equipment.dto'

@Injectable()
export class EquipmentService {
  constructor(private repository: EquipmentRepository) {}

  async create(data: CreateEquipamentDto) {
    const exists = await this.repository.findBySerial(data.serial)

    if (exists) {
      throw new BadRequestException('Já existe um equipamento com esse serial')
    }

    return this.repository.create(data)
  }

  async findBySerial(serial: string) {
    return this.repository.findBySerial(serial)
  }

  async findAll() {
    return this.repository.findAll()
  }
}
