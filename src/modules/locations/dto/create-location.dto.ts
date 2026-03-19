import { IsString } from 'class-validator'

export class CreateLocationtDto {
  @IsString()
  description: string
}
