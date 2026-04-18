import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Order } from './order.entity'
import { OrderItem } from './order-item.entity'
import { CreateOrderDto } from './dto/create-order.dto'
import { UsersService } from '../users/users.service'

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private ordersRepository: Repository<Order>,
    @InjectRepository(OrderItem)
    private orderItemsRepository: Repository<OrderItem>,
    private usersService: UsersService,
  ) {}

  async getOrders(userId: string): Promise<Order[]> {
    return this.ordersRepository.find({
      where: { user: { id: userId } },
      order: { createdAt: 'DESC' },
    })
  }

  async getOrder(orderId: string): Promise<Order> {
    const order = await this.ordersRepository.findOne({
      where: { id: orderId },
    })
    if (!order) throw new NotFoundException('Order not found')
    return order
  }

  async createOrder(userId: string, createOrderDto: CreateOrderDto): Promise<Order> {
    const user = await this.usersService.findById(userId)
    if (!user) throw new NotFoundException('User not found')

    const items = createOrderDto.items.map((item) =>
      this.orderItemsRepository.create({
        productName: item.productName,
        productImage: item.productImage,
        price: item.price,
        quantity: item.quantity,
      })
    )

    const order = this.ordersRepository.create({
      user,
      items,
      totalPrice: createOrderDto.totalPrice,
      status: 'pending',
    })

    return this.ordersRepository.save(order)
  }

  async updateStatus(orderId: string, status: string): Promise<Order> {
    const order = await this.getOrder(orderId)
    order.status = status
    return this.ordersRepository.save(order)
  }

  async getAllOrders(): Promise<Order[]> {
  return this.ordersRepository.find({
    relations: ['user'],
    order: { createdAt: 'DESC' },
    })
  }
}