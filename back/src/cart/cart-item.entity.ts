import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm'
import { User } from '../users/user.entity'
import { Product } from '../products/product.entity'

@Entity()
export class CartItem {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  user: User

  @ManyToOne(() => Product, { onDelete: 'CASCADE' })
  product: Product

  @Column({ default: 1 })
  quantity: number
}