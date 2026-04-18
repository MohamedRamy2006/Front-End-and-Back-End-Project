import { IsArray, IsNumber, IsString, ValidateNested } from "class-validator";
import { Type } from "class-transformer";

export class CheckoutItemDto {
    @IsString()
    name: string;

    @IsString()
    image: string;

    @IsNumber()
    price: number;

    @IsNumber()
    quantity: number;
}

export class CreateCheckoutDto {
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CheckoutItemDto)
    items: CheckoutItemDto[];

    @IsString()
    userId: string;
}
