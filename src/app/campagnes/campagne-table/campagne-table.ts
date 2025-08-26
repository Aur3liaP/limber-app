import { Component, input } from '@angular/core';
import { Campagne } from '../../models/campagne.model';

@Component({
  selector: 'app-campagne-table',
  imports: [],
  templateUrl: './campagne-table.html',
  styleUrl: './campagne-table.css'
})
export class CampagneTable {
  campagnes = input<Campagne[]>([]);
}
