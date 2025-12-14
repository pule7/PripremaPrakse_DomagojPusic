import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private products: Product[] = [
    { name: "Mobitel", category: "Tehnologija", price: 1000 },
    { name: "Kopacke", category: "Sport", price: 300 },
    { name: "Lopta", category: "Sport", price: 100 },
    { name: "Sofa", category: "Namjestaj", price: 1400 },
    { name: "Sat", category: "Tehnologija", price: 400 }
  ];

  getProducts(): Product[] {
    return this.products;
  }
}
