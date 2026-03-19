import { PrismaService } from '@/prisma/prisma.service'
import { Injectable, NotFoundException } from '@nestjs/common'

@Injectable()
export class EquipmentRepository {
  constructor(private prisma: PrismaService) {}

  async create(data: { locationId: string; description: string; serial: string }) {
    return this.prisma.equipment.create({ data })
  }

  async findBySerial(serial: string) {
    const equipament = await this.prisma.equipment.findUnique({ where: { serial } })

    if (!serial) throw new NotFoundException(`Equipamento com serial ${serial} não encontrado`)
    return equipament
  }

  async findAll() {
    return this.prisma.equipment.findMany({
      include: {
        location: true,
      },
    })
  }

  async findByLocation(locationId: string) {
    return this.prisma.equipment.findMany({
      where: { locationId },
    })
  }

  async finbyId(id: string) {
    return this.prisma.equipment.findUnique(id)
  }
}
