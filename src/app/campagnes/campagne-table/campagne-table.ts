import { Component, input, output } from '@angular/core';
import { Campagne } from '../../models/campagne.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-campagne-table',
  imports: [CommonModule, FormsModule],
  templateUrl: './campagne-table.html',
  styleUrl: './campagne-table.css'
})
export class CampagneTable {
  campagnes = input<Campagne[]>([]);
  
  currentPage = input<number>(1);
  itemsPerPage = input<number>(10);
  totalItems = input<number>(0);
  totalPages = input<number>(1);
  canGoPrevious = input<boolean>(false);
  canGoNext = input<boolean>(false);
  paginationText = input<string>('1/1');

  pageChange = output<number>();
  itemsPerPageChange = output<number>();
  previousPage = output<void>();
  nextPage = output<void>();

  onPageChange(page: number): void {
    this.pageChange.emit(page);
  }

  onItemsPerPageChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    const size = parseInt(target.value);
    this.itemsPerPageChange.emit(size);
  }

  onPreviousPage(): void {
    this.previousPage.emit();
  }

  onNextPage(): void {
    this.nextPage.emit();
  }
}