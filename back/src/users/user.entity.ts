import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm'

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column({ unique: true })
  email: string

  @Column()
  password: string

  @Column()
  role: string

  @Column({ nullable: true })
  resetCode: string

  @Column({ nullable: true })
  resetCodeExpiry: Date
}