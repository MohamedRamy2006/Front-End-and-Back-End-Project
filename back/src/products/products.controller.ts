import { Controller, Get, Post, Delete, Param, Body, Query, Patch } from '@nestjs/common'
import { ProductsService } from './products.service'
import { CreateProductDto } from './dto/create-product.dto'
import { Product } from './product.entity'

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  findAll(
    @Query('category') category?: string,
    @Query('isNew') isNew?: string,
    @Query('minPrice') minPrice?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('search') search?: string,
  ): Promise<Product[]> {
    return this.productsService.findAll({
      category,
      isNew: isNew === 'true' ? true : undefined,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      search,
    })
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Product> {
  return this.productsService.findOne(id)
  }

  @Post()
  create(@Body() createProductDto: CreateProductDto): Promise<Product> {
    return this.productsService.create(createProductDto)
  }

   @Patch(':id')
    update(@Param('id') id: string, @Body() updateDto: Partial<CreateProductDto>) {
      return this.productsService.update(id, updateDto)
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.productsService.remove(id)
  }
}