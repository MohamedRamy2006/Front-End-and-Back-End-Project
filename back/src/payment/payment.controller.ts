import { Controller, Post } from "@nestjs/common";
import { Body } from "@nestjs/common";
import { PaymentService } from "./payment.service";
import { CreateCheckoutDto } from "./dto/create-checkout.dto";

@Controller('payment')
export class PaymentController {
    constructor(private readonly paymentService: PaymentService) {}

    @Post('create-intent')
    createPaymentIntent(@Body() createCheckoutDto: CreateCheckoutDto) {
        return this.paymentService.createPaymentIntent(createCheckoutDto)
  }
}
