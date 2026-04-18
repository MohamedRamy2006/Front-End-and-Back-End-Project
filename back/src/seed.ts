import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'
import { ProductsService } from './products/products.service'

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule)
  const productsService = app.get(ProductsService)

  const products = [
  { name: 'Black Oversized Hoodie', originalPrice: 89, image: '🧥', category: "Men's Wear", isNew: true },
  { name: 'Slim Fit Trousers', originalPrice: 65, image: '👖', category: "Men's Wear", isNew: false },
  { name: 'Elegant Midi Dress', originalPrice: 120, image: '👗', category: "Women's Wear", isNew: true },
  { name: 'Leather Handbag', originalPrice: 150, image: '👜', category: 'Accessories', isNew: true },
  { name: 'White Sneakers', originalPrice: 95, image: '👟', category: 'Footwear', isNew: false },
  { name: 'Wool Coat', originalPrice: 200, image: '🧣', category: "Women's Wear", isNew: false },
  { name: 'Silver Necklace', originalPrice: 45, image: '📿', category: 'Accessories', isNew: true },
  { name: 'Running Shoes', originalPrice: 110, image: '👠', category: 'Footwear', isNew: false },
]

  for (const product of products) {
    await productsService.create(product)
  }

  console.log('✅ Database seeded successfully!')
  await app.close()
}

seed()