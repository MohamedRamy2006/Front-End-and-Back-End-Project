import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { CartItem } from './cart-item.entity'
import { AddToCartDto } from './dto/add-to-cart.dto'
import { UsersService } from '../users/users.service'
import { ProductsService } from '../products/products.service'

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(CartItem)
    private cartRepository: Repository<CartItem>,
    private usersService: UsersService,
    private productsService: ProductsService,
  ) {}

  async getCart(userId: string): Promise<CartItem[]> {
    return this.cartRepository.find({
      where: { user: { id: userId } },
      relations: ['product'],
    })
  }

  async addToCart(userId: string, addToCartDto: AddToCartDto): Promise<CartItem> {
    const user = await this.usersService.findById(userId)
    if (!user) throw new NotFoundException('User not found')

    const product = await this.productsService.findOne(addToCartDto.productId)
    const existing = await this.cartRepository.findOne({
      where: { user: { id: userId }, product: { id: product.id } },
    })

    if (existing) {
      existing.quantity += addToCartDto.quantity
      return this.cartRepository.save(existing)
    }

    const cartItem = this.cartRepository.create({
      user,
      product,
      quantity: addToCartDto.quantity,
    })
    return this.cartRepository.save(cartItem)
  }

  async removeFromCart(userId: string, cartItemId: string): Promise<void> {
    const item = await this.cartRepository.findOne({
      where: { id: cartItemId, user: { id: userId } },
    })
    if (!item) throw new NotFoundException('Cart item not found')
    await this.cartRepository.remove(item)
  }

  async clearCart(userId: string): Promise<void> {
    const items = await this.getCart(userId)
    await this.cartRepository.remove(items)
  }

  async getTotalPrice(userId: string): Promise<number> {
    const items = await this.getCart(userId)
    return items.reduce((total, item) => {
      const price = item.product.discountPrice ?? item.product.originalPrice
      return total + price * item.quantity
    }, 0)
  }

  async updateQuantity(userId: string, itemId: string, quantity: number): Promise<CartItem> {
    const item = await this.cartRepository.findOne({
      where: { id: itemId, user: { id: userId } },
    })
    if (!item) throw new NotFoundException('Cart item not found')
    item.quantity = quantity
    return this.cartRepository.save(item)
  }
}