import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PetService } from '../../services/pet.service';
import { Pet, PetStatus } from '../../models/pet.model';
import { SnackbarService } from '../../common/services/snackbar.service';


@Component({
  selector: 'app-pet-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './pet-form.component.html',
  styleUrl: './pet-form.component.scss',
})
export class PetFormComponent implements OnInit {
  pet: Pet = {
    name: '',
    category: '',
    status: PetStatus.AVAILABLE,
    price: 0,
    photoUrls: [],
    description: '',
    age: undefined,
    breed: '',
  };

  isEditMode = false;
  petId: number | null = null;
  photoUrlInput: string = '';
  statuses = Object.values(PetStatus);

  constructor(
    private petService: PetService,
    private route: ActivatedRoute,
    private router: Router,
    private snackbar:SnackbarService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      if (params['id']) {
        this.isEditMode = true;
        this.petId = +params['id'];
        this.loadPet(this.petId);
      }
    });
  }

  loadPet(id: number): void {
    this.petService.getPet(id).subscribe({
      next: (data) => {
        this.pet = {
          ...data,
          price: Number(data.price), // Convert price to number
        };
        if (!this.pet.photoUrls) {
          this.pet.photoUrls = [];
        }
      },
      error: (error) => this.snackbar.error("Error loading pets", 5000),
    });
  }

  addPhotoUrl(): void {
    if (this.photoUrlInput.trim()) {
      if (!this.pet.photoUrls) {
        this.pet.photoUrls = [];
      }
      this.pet.photoUrls.push(this.photoUrlInput.trim());
      this.photoUrlInput = '';
    }
  }

  removePhotoUrl(index: number): void {
    this.pet.photoUrls?.splice(index, 1);
  }

  onSubmit(): void {
    if (this.isEditMode && this.petId) {
      // Only send updatable fields with proper data types
      const updateData: any = {
        name: this.pet.name,
        category: this.pet.category,
        status: this.pet.status,
        price: Number(this.pet.price),
      };

      // Only include optional fields if they have values
      if (this.pet.photoUrls && this.pet.photoUrls.length > 0) {
        updateData.photoUrls = this.pet.photoUrls;
      }
      if (this.pet.description && this.pet.description.trim()) {
        updateData.description = this.pet.description;
      }
      if (this.pet.age !== undefined && this.pet.age !== null) {
        updateData.age = Number(this.pet.age);
      }
      if (this.pet.breed && this.pet.breed.trim()) {
        updateData.breed = this.pet.breed;
      }
      
      this.petService.updatePet(this.petId, updateData).subscribe({
        next: () => {
          this.snackbar.success('Pet Updated Successfully', 2000);
          this.router.navigate(['/']);
        },
        error: (error) => {
          //console.error('Error updating pet:', error);
          this.snackbar.error("Error updating pet, please try agian after sometime", 5000);
        },
      });
    } else {
      this.petService.createPet(this.pet).subscribe({
        next: () => {
          this.snackbar.success('Pet added Successfully', 2000);
          this.router.navigate(['/']);
        },
        error: (error) => {
         // console.error('Error creating pet:', error);
          this.snackbar.error("Error creating pet, please try agian after sometime", 5000);
        },
      });
    }
  }
}

