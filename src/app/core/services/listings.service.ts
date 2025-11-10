import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root'
})
export class ListingsService {

  private apiUrl = 'http://localhost:3000/listings';

  constructor(private http: HttpClient) {}

  getListings(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getListingById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }
}
