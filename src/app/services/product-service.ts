import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  products: Product[] = [];

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>('http://localhost:8080/products');
  }

    deleteProduct(p: Product) {
    const confirmation = confirm(`Are you sure you want to delete ${p.name}?`);
    if (!confirmation) {
      return;
    }
    this.products = this.products.filter((product: Product) => product.id !== p.id);
  }
}
