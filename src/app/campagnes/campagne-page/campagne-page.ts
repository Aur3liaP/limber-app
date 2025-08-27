import { Component, OnInit } from '@angular/core';
import { CampagneTable } from "../campagne-table/campagne-table";
import { CampagnesService } from '../../services/campagnes.service';
import { Campagne } from '../../models/campagne.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-campagne-page',
  imports: [CampagneTable, CommonModule, FormsModule],
  templateUrl: './campagne-page.html',
  styleUrl: './campagne-page.css'
})
export class CampagnePage implements OnInit {
  allCampagnes: Campagne[] = [];
  filteredCampagnes: Campagne[] = [];
  paginatedCampagnes: Campagne[] = [];

  searchTerm: string = '';
  sortKey: string = 'dateCreation_desc';

  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalPages: number = 1;

  constructor(private campagnesService: CampagnesService) {}

  ngOnInit(): void {
    this.campagnesService.getCampagnes().subscribe({
      next: (data) => {
        this.allCampagnes = data;
        this.applyFiltersAndSort();
      },
      error: (err) => console.error('Erreur de chargement des campagnes :', err),
    });
  }

  applyFiltersAndSort(): void {
    let tempCampagnes = [...this.allCampagnes];

    // Filtrage par terme de recherche
    if (this.searchTerm.trim()) {
      tempCampagnes = tempCampagnes.filter(campagne =>
        campagne.nom.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        campagne.tags.some(tag => tag.toLowerCase().includes(this.searchTerm.toLowerCase()))
      );
    }
    
    this.filteredCampagnes = tempCampagnes;
    this.sortCampagnes();
    this.updatePagination();
  }

  onSearch(): void {
    this.currentPage = 1;
    this.applyFiltersAndSort();
  }

  onSort(): void {
    this.currentPage = 1;
    this.applyFiltersAndSort();
  }

  sortCampagnes(): void {
    this.filteredCampagnes.sort((a, b) => {
      switch (this.sortKey) {
        case 'dateCreation_desc':
          return new Date(b.dateCreation).getTime() - new Date(a.dateCreation).getTime();
        case 'dateCreation_asc':
          return new Date(a.dateCreation).getTime() - new Date(b.dateCreation).getTime();
        case 'nom_asc':
          return a.nom.localeCompare(b.nom);
        case 'nom_desc':
          return b.nom.localeCompare(a.nom);
        default:
          return 0;
      }
    });
  }

  updatePagination(): void {
    this.totalPages = Math.ceil(this.filteredCampagnes.length / this.itemsPerPage);
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = Math.min(startIndex + this.itemsPerPage, this.filteredCampagnes.length);
    this.paginatedCampagnes = this.filteredCampagnes.slice(startIndex, endIndex);
  }

  onPageChange(newPage: number): void {
    if (newPage >= 1 && newPage <= this.totalPages) {
      this.currentPage = newPage;
      this.updatePagination();
    }
  }

  onItemsPerPageChange(newSize: number): void {
    this.itemsPerPage = newSize;
    this.currentPage = 1; 
    this.updatePagination();
  }

  getPaginationText(): string {
    return `${this.currentPage}/${this.totalPages}`;
  }

  canGoPrevious(): boolean {
    return this.currentPage > 1;
  }

  canGoNext(): boolean {
    return this.currentPage < this.totalPages;
  }

  goToPrevious(): void {
    if (this.canGoPrevious()) {
      this.onPageChange(this.currentPage - 1);
    }
  }

  goToNext(): void {
    if (this.canGoNext()) {
      this.onPageChange(this.currentPage + 1);
    }
  }
}