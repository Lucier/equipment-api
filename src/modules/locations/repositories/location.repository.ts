import { PrismaService } from '@/prisma/prisma.service'
import { Injectable, NotFoundException } from '@nestjs/common'

@Injectable()
export class LocationRepository {
  constructor(private prisma: PrismaService) {}

  async create(data: { description: string }) {
    return this.prisma.location.create({ data })
  }

  async findById(id: string) {
    const location = await this.prisma.location.findUnique({ where: { id } })

    if (!location) throw new NotFoundException(`Local com ID ${id} não encontrado`)
    return location
  }

  async findAll() {
    return this.prisma.location.findMany()
  }
}
