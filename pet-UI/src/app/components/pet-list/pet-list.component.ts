import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PetService } from '../../services/pet.service';
import { Pet, PetStatus } from '../../models/pet.model';
import { AuthService } from '../../common/services/auth.service'
import { SnackbarService } from '../../common/services/snackbar.service';



@Component({
  selector: 'app-pet-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './pet-list.component.html',
  styleUrl: './pet-list.component.scss',
})
export class PetListComponent implements OnInit {
  pets: Pet[] = [];
  filteredPets: Pet[] = [];
  selectedStatus: string = 'all';
  searchTerm: string = '';
  PetStatus = PetStatus;
  currentUser: any = null;

  constructor(
    private petService: PetService,
    public authService: AuthService,
    private router: Router,
    private snackbar:SnackbarService
  ) {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  ngOnInit(): void {
    this.loadPets();
  }

  loadPets(): void {
    this.petService.getPets().subscribe({
      next: (data) => {
        this.pets = data;
        this.applyFilters();
      },
      error: (error) => console.error('Error loading pets:', error),
    });
  }

  filterByStatus(status: string): void {
    this.selectedStatus = status;
    if (status === 'all') {
      this.loadPets();
    } else {
      // Use backend API for server-side filtering
      this.petService.getPetsByStatus(status).subscribe({
        next: (data) => {
          this.pets = data;
          this.applyFilters();
        },
        error: (error) => console.error('Error filtering pets:', error),
      });
    }
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.applyFilters();
  }

  applyFilters(): void {
    let result = [...this.pets];

    // Apply search filter
    if (this.searchTerm.trim()) {
      const searchLower = this.searchTerm.toLowerCase().trim();
      result = result.filter(pet => 
        pet.name?.toLowerCase().includes(searchLower) ||
        pet.breed?.toLowerCase().includes(searchLower) ||
        pet.category?.toLowerCase().includes(searchLower) ||
        pet.description?.toLowerCase().includes(searchLower)
      );
    }

    this.filteredPets = result;
  }

  // deletePet(id: number | undefined): void {
  //   if (!id) return;

  //   if (confirm('Are you sure you want to delete this pet?')) {
  //     this.petService.deletePet(id).subscribe({
  //       next: () => {
  //         this.snackbar.success('Pet deleted Successfully', 2000);
  //         this.loadPets();
  //       },
  //       error: () => {
  //         this.snackbar.error("Error deleting pet", 5000);
  //       }
  //     });
  //   }
  // }

  deletePet(id: number | undefined): void {
    if (!id) return;
  
    const snackBarRef = this.snackbar.confirm(
      'Are you sure you want to delete this pet?',
      'DELETE',
      5000
    );
  
    snackBarRef.onAction().subscribe(() => {
      this.petService.deletePet(id).subscribe({
        next: () => {
          this.snackbar.success('Pet deleted successfully', 2000);
          this.loadPets();
        },
        error: () => {
          this.snackbar.error('Error deleting pet', 5000);
        }
      });
    });
  }

  getStatusClass(status: PetStatus): string {
    switch (status) {
      case PetStatus.AVAILABLE:
        return 'status-available';
      case PetStatus.PENDING:
        return 'status-pending';
      case PetStatus.SOLD:
        return 'status-sold';
      default:
        return '';
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['']);
  }
}