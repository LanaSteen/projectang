import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Api {
  constructor(private http: HttpClient) {}

  getProducts() {
    return this.http.get('https://restaurant.stepprojects.ge/api/Products/GetAll');
  }

  getCategories() {
    return this.http.get('https://restaurant.stepprojects.ge/api/Categories/GetAll');
  }

  getCategoryById(id: number) {
    return this.http.get(`https://restaurant.stepprojects.ge/api/Categories/GetCategory/${id}`);
  }
  getCart() {
    return this.http.get('https://restaurant.stepprojects.ge/api/Baskets/GetAll');
  }
}
