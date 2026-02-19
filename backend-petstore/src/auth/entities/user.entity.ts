import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('users')
export class User {
  @ApiProperty()
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty()
  @Column({ unique: true })
  username: string;

  @Column()
  password: string; // hashed password

  @ApiProperty()
  @Column({ default: 'user' })
  role: string; // 'admin' or 'user'

  @ApiProperty()
  @CreateDateColumn()
  createdAt: Date;
}
