import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pet } from './entities/pet.entity';
import { CreatePetDto } from './dto/create-pet.dto';
import { UpdatePetDto } from './dto/update-pet.dto';

@Injectable()
export class PetService {
  constructor(
    @InjectRepository(Pet)
    private petRepository: Repository<Pet>,
  ) {}

  // Create and save a new pet to the database
  async create(createPetDto: CreatePetDto): Promise<Pet> {
    const pet = this.petRepository.create(createPetDto);
    return await this.petRepository.save(pet);
  }

  // Retrieve all pets ordered by creation date
  async findAll(): Promise<Pet[]> {
    return await this.petRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  // Find a single pet by ID or throw NotFoundException
  async findOne(id: number): Promise<Pet> {
    const pet = await this.petRepository.findOne({ where: { id } });

    if (!pet) {
      throw new NotFoundException(`Pet with ID ${id} not found`);
    }

    return pet;
  }

  // Update pet details and save changes
  async update(id: number, updatePetDto: UpdatePetDto): Promise<Pet> {
    const pet = await this.findOne(id);

    Object.assign(pet, updatePetDto);

    return await this.petRepository.save(pet);
  }

  // Remove a pet from the database
  async remove(id: number): Promise<void> {
    const pet = await this.findOne(id);
    await this.petRepository.remove(pet);
  }

  // Find pets filtered by status
  async findByStatus(status: string): Promise<Pet[]> {
    return await this.petRepository.find({
      where: { status: status as any },
      order: { createdAt: 'DESC' },
    });
  }
}
