import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Serie } from '../models/serie';

@Injectable({
  providedIn: 'root',
})
export class SeriesService {
  private apiUrl = 'https://peticiones.online/api/series';

  constructor(private http: HttpClient) {}

  getSeries(): Observable<Serie[]> {
    return this.http.get<Serie[]>(this.apiUrl);
  }

  createSerie(serie: Omit<Serie, 'id'>): Observable<Serie> {
    return this.http.post<Serie>(this.apiUrl, serie);
  }
}
