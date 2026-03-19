import { Injectable } from '@nestjs/common'
import { LocationRepository } from '../repositories/location.repository'
import { CreateLocationtDto } from '../dto/create-location.dto'

@Injectable()
export class LocationService {
  constructor(private repository: LocationRepository) {}

  async create(data: CreateLocationtDto) {
    return this.repository.create(data)
  }

  async findById(id: string) {
    return this.repository.findById(id)
  }

  async findAll() {
    return this.repository.findAll()
  }
}
