import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm'

@Entity()
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column()
  name: string

  @Column('decimal')
  originalPrice: number

  @Column('decimal', { nullable: true })
  discountPrice: number

  @Column()
  image: string

  @Column()
  category: string

  @Column({ default: false })
  isNew: boolean
}