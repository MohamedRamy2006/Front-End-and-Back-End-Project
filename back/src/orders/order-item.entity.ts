import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm'
import { Order } from './order.entity'

@Entity()
export class OrderItem {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @ManyToOne(() => Order, (order) => order.items, { onDelete: 'CASCADE' })
  order: Order

  @Column()
  productName: string

  @Column()
  productImage: string

  @Column('decimal')
  price: number

  @Column()
  quantity: number
}