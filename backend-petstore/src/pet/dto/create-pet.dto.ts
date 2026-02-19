import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsEnum,
  IsNumber,
  IsOptional,
  IsArray,
  Min,
} from 'class-validator';
import { PetStatus } from '../entities/pet.entity';

export class CreatePetDto {
  // Pet name
  @ApiProperty({ description: 'The name of the pet', example: 'Fluffy' })
  @IsString()
  name: string;

  // Pet category (e.g., Dog, Cat, Bird)
  @ApiProperty({ description: 'The category of the pet', example: 'Cat' })
  @IsString()
  category: string;

  // Pet availability status (available, pending, sold)
  @ApiProperty({
    description: 'The status of the pet',
    enum: PetStatus,
    default: PetStatus.AVAILABLE,
  })
  @IsEnum(PetStatus)
  @IsOptional()
  status?: PetStatus;

  // Pet price in Malaysian Ringgit (RM)
  @ApiProperty({ description: 'The price of the pet in RM', example: 150.0 })
  @IsNumber()
  @Min(0)
  price: number;

  // Array of photo URLs for the pet
  @ApiProperty({
    description: 'Array of photo URLs',
    type: [String],
    required: false,
  })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  photoUrls?: string[];

  // Detailed description of the pet
  @ApiProperty({
    description: 'Description of the pet',
    required: false,
    example: 'A friendly and playful kitten',
  })
  @IsString()
  @IsOptional()
  description?: string;

  // Pet age in months
  @ApiProperty({
    description: 'The age of the pet in months',
    required: false,
    example: 6,
  })
  @IsNumber()
  @IsOptional()
  age?: number;

  // Pet breed
  @ApiProperty({
    description: 'The breed of the pet',
    required: false,
    example: 'Persian',
  })
  @IsString()
  @IsOptional()
  breed?: string;
}
