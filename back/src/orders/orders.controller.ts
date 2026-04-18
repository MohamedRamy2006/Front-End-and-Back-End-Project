import { Controller, Get, Post, Patch, Param, Body } from '@nestjs/common'
import { OrdersService } from './orders.service'
import { CreateOrderDto } from './dto/create-order.dto'

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get(':userId')
  getOrders(@Param('userId') userId: string) {
    return this.ordersService.getOrders(userId)
  }

  @Get('detail/:orderId')
  getOrder(@Param('orderId') orderId: string) {
    return this.ordersService.getOrder(orderId)
  }

  @Post(':userId')
  createOrder(
    @Param('userId') userId: string,
    @Body() createOrderDto: CreateOrderDto
  ) {
    return this.ordersService.createOrder(userId, createOrderDto)
  }

  @Patch(':orderId/status')
  updateStatus(
    @Param('orderId') orderId: string,
    @Body('status') status: string
  ) {
    return this.ordersService.updateStatus(orderId, status)
  }
}
