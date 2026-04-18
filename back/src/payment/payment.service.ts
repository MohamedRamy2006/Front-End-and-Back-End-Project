import { Injectable } from "@nestjs/common";
import Stripe from "stripe";
import { ConfigService } from "@nestjs/config";
import { CreateCheckoutDto } from "./dto/create-checkout.dto";

@Injectable()
export class PaymentService {
    private stripe: Stripe;

    constructor(private configService: ConfigService) {
        this.stripe = new Stripe(this.configService.get<string>('STRIPE_SECRET_KEY')!)
    }

    async createPaymentIntent(createCheckoutDto: CreateCheckoutDto) {
        const totalAmount = createCheckoutDto.items.reduce(
            (total, item) => total + item.price * item.quantity * 100,
            0
        )

        const paymentIntent = await this.stripe.paymentIntents.create({
            amount: Math.round(totalAmount),
            currency: 'usd',
            metadata: { userId: createCheckoutDto.userId },
        })
        console.log('Payment intent created:', paymentIntent)

        return {clientSecret: paymentIntent.client_secret}
    }
}