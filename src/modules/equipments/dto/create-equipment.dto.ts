import { IsString } from 'class-validator'

export class CreateEquipamentDto {
  @IsString()
  description: string

  @IsString()
  serial: string

  @IsString()
  locationId: string
}
