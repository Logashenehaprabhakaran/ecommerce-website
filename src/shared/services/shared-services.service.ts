import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class SharedServicesService {
  private api_url = 'https://dummyjson.com/products';
  constructor(private http: HttpClient) {}
  getCardItems() {
    return this.http.get(this.api_url);
  }
}
