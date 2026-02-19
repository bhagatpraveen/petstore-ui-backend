import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

export enum PetStatus {
  AVAILABLE = 'available',
  PENDING = 'pending',
  SOLD = 'sold',
}

@Entity('pets')
export class Pet {
  // Unique identifier (auto-generated)
  @ApiProperty({ description: 'The unique identifier of the pet' })
  @PrimaryGeneratedColumn()
  id: number;

  // Pet name
  @ApiProperty({ description: 'The name of the pet' })
  @Column()
  name: string;

  // Pet category (e.g., Dog, Cat, Bird)
  @ApiProperty({
    description: 'The category of the pet (e.g., dog, cat, bird)',
  })
  @Column()
  category: string;

  // Pet availability status (available, pending, sold)
  @ApiProperty({ description: 'The status of the pet', enum: PetStatus })
  @Column({
    type: 'enum',
    enum: PetStatus,
    default: PetStatus.AVAILABLE,
  })
  status: PetStatus;

  // Pet price in Malaysian Ringgit (RM)
  @ApiProperty({ description: 'The price of the pet in RM' })
  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  // Array of photo URLs for the pet
  @ApiProperty({ description: 'Array of photo URLs', type: [String] })
  @Column('simple-array', { nullable: true })
  photoUrls: string[];

  // Detailed description of the pet
  @ApiProperty({ description: 'Description of the pet' })
  @Column('text', { nullable: true })
  description: string;

  // Pet age in months
  @ApiProperty({ description: 'The age of the pet in months' })
  @Column({ nullable: true })
  age: number;

  // Pet breed
  @ApiProperty({ description: 'The breed of the pet' })
  @Column({ nullable: true })
  breed: string;

  // Timestamp when the pet record was created
  @ApiProperty({ description: 'Creation timestamp' })
  @CreateDateColumn()
  createdAt: Date;

  // Timestamp when the pet record was last updated
  @ApiProperty({ description: 'Last update timestamp' })
  @UpdateDateColumn()
  updatedAt: Date;
}
