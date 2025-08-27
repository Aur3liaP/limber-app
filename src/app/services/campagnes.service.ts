import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Campagne } from '../models/campagne.model';

@Injectable({
  providedIn: 'root'
})
export class CampagnesService {
  private url = 'assets/data/campagnes.json';

  constructor(private http: HttpClient) {}

  getCampagnes(): Observable<Campagne[]> {
    return this.http.get<Campagne[]>(this.url);
  }
}
