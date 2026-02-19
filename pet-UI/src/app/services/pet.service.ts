import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Pet } from '../models/pet.model';

@Injectable({
  providedIn: 'root',
})
export class PetService {
  private apiUrl = 'http://localhost:3000/pets';

  constructor(private http: HttpClient) {}

  // Get all pets
  getPets(): Observable<Pet[]> {
    return this.http.get<Pet[]>(this.apiUrl);
  }

  // Get pets by status
  getPetsByStatus(status: string): Observable<Pet[]> {
    return this.http.get<Pet[]>(`${this.apiUrl}?status=${status}`);
  }

  // Get a specific pet by ID
  getPet(id: number): Observable<Pet> {
    return this.http.get<Pet>(`${this.apiUrl}/${id}`);
  }

  // Create a new pet
  createPet(pet: Pet): Observable<Pet> {
    return this.http.post<Pet>(this.apiUrl, pet);
  }

  // Update pet details
  updatePet(id: number, pet: Partial<Pet>): Observable<Pet> {
    return this.http.patch<Pet>(`${this.apiUrl}/${id}`, pet);
  }

  // Delete a pet
  deletePet(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

