import { IsString, IsNumber, IsArray, ValidateNested, Min } from 'class-validator'
import { Type } from 'class-transformer'

export class OrderItemDto {
  @IsString()
  productId: string

  @IsString()
  productName: string

  @IsString()
  productImage: string

  @IsNumber()
  price: number

  @IsNumber()
  @Min(1)
  quantity: number
}

export class CreateOrderDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items: OrderItemDto[]

  @IsNumber()
  totalPrice: number
}