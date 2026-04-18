import api from './axios'

export type CheckoutItem = {
    name: string;
    image: string;
    price: number;
    quantity: number;
}

export const createPaymentIntent = async (
    userId: string,
    items: CheckoutItem[]
): Promise<string> => {
    const response = await api.post('/payment/create-intent', { userId, items })
    console.log('Full response data:', response.data)  // ← add this
    console.log('clientSecret:', response.data.clientSecret)
    return response.data.clientSecret;
}