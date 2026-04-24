import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product-service';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {

  products: Product[];

  constructor(private productService: ProductService) {
    this.products = [];
  }

  getAllProducts() {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
      },
      error: (err) => {
        console.error('Error fetching products:', err);
      }
    });
  }

  ngOnInit(): void {
    this.getAllProducts();
  }

  handleDelete(p: Product) {
    this.productService.deleteProduct(p);
    this.getAllProducts();
  }

}
