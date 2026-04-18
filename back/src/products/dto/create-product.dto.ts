import { IsString, IsNumber, IsBoolean, IsOptional } from 'class-validator'

export class CreateProductDto {
  @IsString()
  name: string

  @IsNumber()
  originalPrice: number

  @IsNumber()
  @IsOptional()
  discountPrice?: number

  @IsString()
  image: string

  @IsString()
  category: string

  @IsBoolean()
  @IsOptional()
  isNew?: boolean
}