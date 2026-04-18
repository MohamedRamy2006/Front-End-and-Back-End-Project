import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Product } from './product.entity'
import { CreateProductDto } from './dto/create-product.dto'

export type ProductFilters = {
  category?: string
  isNew?: boolean
  minPrice?: number
  maxPrice?: number
  search?: string
}

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productsRepository: Repository<Product>
  ) {}

  async findAll(filters: ProductFilters = {}): Promise<Product[]> {
    const query = this.productsRepository.createQueryBuilder('product')

    if (filters.category) {
      query.andWhere('product.category = :category', { category: filters.category })
    }

    if (filters.isNew !== undefined) {
      query.andWhere('product.isNew = :isNew', { isNew: filters.isNew })
    }

    if (filters.minPrice !== undefined) {
      query.andWhere('product.discountPrice >= :minPrice OR product.originalPrice >= :minPrice', { minPrice: filters.minPrice })
    }

    if (filters.maxPrice !== undefined) {
      query.andWhere('product.discountPrice <= :maxPrice OR product.originalPrice <= :maxPrice', { maxPrice: filters.maxPrice })
    }

    if (filters.search) {
      query.andWhere('LOWER(product.name) LIKE :search', { 
      search: `%${filters.search.toLowerCase()}%` 
    })
}

    return query.getMany()

  }

  async findOne(id: string): Promise<Product> {
    const product = await this.productsRepository.findOne({ where: { id } })
    if (!product) throw new NotFoundException(`Product #${id} not found`)
    return product
  }

   create(createProductDto: CreateProductDto): Promise<Product> {
    const product = this.productsRepository.create(createProductDto)
    return this.productsRepository.save(product)
  }

  async update(id: string, updateDto: Partial<CreateProductDto>): Promise<Product> {
    const product = await this.findOne(id)
    Object.assign(product, updateDto)
    return this.productsRepository.save(product)
  }

  async remove(id: string): Promise<void> {
    const product = await this.findOne(id)
    await this.productsRepository.remove(product)
  }
}
