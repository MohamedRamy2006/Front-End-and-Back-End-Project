import { Controller, Get, Post, Delete, Param, Body, Patch } from '@nestjs/common'
import { CartService } from './cart.service'
import { AddToCartDto } from './dto/add-to-cart.dto'


@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

 @Get(':userId')
  getCart(@Param('userId') userId: string) {
  return this.cartService.getCart(userId)
  }

  @Post(':userId')
  addToCart(@Param('userId') userId: string, @Body() addToCartDto: AddToCartDto) {
    return this.cartService.addToCart(userId, addToCartDto)
  }

  @Delete(':userId/:itemId')
  removeFromCart(@Param('userId') userId: string, @Param('itemId') itemId: string) {
    return this.cartService.removeFromCart(userId, itemId)
  }

  @Delete(':userId/clear')
  clearCart(@Param('userId') userId: string) {
    return this.cartService.clearCart(userId)
  }

  @Get(':userId/total')
  getTotalPrice(@Param('userId') userId: string) {
    return this.cartService.getTotalPrice(userId)
  }

  @Patch(':userId/:itemId')
  updateQuantity(
    @Param('userId') userId: string,
    @Param('itemId') itemId: string,
    @Body('quantity') quantity: number
) {
  return this.cartService.updateQuantity(userId, itemId, quantity)
}
}