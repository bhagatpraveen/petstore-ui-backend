export enum PetStatus {
  AVAILABLE = 'available',
  PENDING = 'pending',
  SOLD = 'sold',
}

export interface Pet {
  id?: number;
  name: string;
  category: string;
  status: PetStatus;
  price: number;
  photoUrls?: string[];
  description?: string;
  age?: number;
  breed?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

