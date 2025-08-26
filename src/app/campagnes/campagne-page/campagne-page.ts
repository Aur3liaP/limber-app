import { Component, OnInit } from '@angular/core';
import { CampagneTable } from "../campagne-table/campagne-table";
import { CampagnesService } from '../../services/campagnes.service';
import { Campagne } from '../../models/campagne.model';

@Component({
  selector: 'app-campagne-page',
  imports: [CampagneTable],
  templateUrl: './campagne-page.html',
  styleUrl: './campagne-page.css'
})
export class CampagnePage implements OnInit{
 campagnes: Campagne[] = [];

  constructor(private campagnesService: CampagnesService) {}

  ngOnInit(): void {
    this.campagnesService.getCampagnes().subscribe({
      next: (data) => (this.campagnes = data),
      error: (err) => console.error('Erreur de chargement des campagnes :', err),
    });
  }
}
