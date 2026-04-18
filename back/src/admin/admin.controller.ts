import {
  Controller, Get, Post, Patch,
  Delete, Param, Body, UseGuards
} from '@nestjs/common'
import { AdminGuard } from '../auth/guards/admin.guard'
import { ProductsService } from '../products/products.service'
import { CreateProductDto } from '../products/dto/create-product.dto'
import { UsersService } from '../users/users.service'
import { OrdersService } from '../orders/orders.service'

@Controller('admin')
@UseGuards(AdminGuard)
export class AdminController {
  constructor(
    private productsService: ProductsService,
    private usersService: UsersService,
    private ordersService: OrdersService,
  ) {}

    @Get('products')
    getAllProducts() {
        return this.productsService.findAll()
    }

    @Post('products')
    createProduct(@Body() createProductDto: CreateProductDto) {
        return this.productsService.create(createProductDto)
    }

    @Patch('products/:id')
    updateProduct(
        @Param('id') id: string,
        @Body() updateProductDto: CreateProductDto
    ) {
        return this.productsService.update(id, updateProductDto)
    }
    
    @Delete('products/:id')
    deleteProduct(@Param('id') id: string) {
        return this.productsService.remove(id)
    }

    @Get('users')
    getAllUsers() {
        return this.usersService.findAll()
    }

    @Patch('users/:id/role')
    updateUserRole(
        @Param('id') id: string,
        @Body('role') role: string
    ) {
        return this.usersService.updateRole(id, role)
    }

    @Delete('users/:id')
    deleteUser(@Param('id') id: string) {
        return this.usersService.remove(id)
    }

    @Get('orders')
    getAllOrders() {
        return this.ordersService.getAllOrders()
    }

    @Patch('orders/:id/status')
    updateOrderStatus(
        @Param('id') id: string,
        @Body('status') status: string
    ) {
        return this.ordersService.updateStatus(id, status)
    }
}