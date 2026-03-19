import { Body, Controller, Get, Param, Post } from '@nestjs/common'
import { LocationService } from '../services/location.service'
import { CreateLocationtDto } from '../dto/create-location.dto'

@Controller('locations')
export class LocationController {
  constructor(private readonly service: LocationService) {}

  @Post()
  create(@Body() body: CreateLocationtDto) {
    return this.service.create(body)
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.service.findById(id)
  }

  @Get()
  findAll() {
    return this.service.findAll()
  }
}
