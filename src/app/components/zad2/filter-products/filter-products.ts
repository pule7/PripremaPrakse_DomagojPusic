import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-filter-products',
  imports: [FormsModule, CommonModule],
  templateUrl: './filter-products.html',
  styleUrl: './filter-products.css',
  standalone: true
})
export class FilterProducts {

  userInput: string = "";

  products = [
    { name: "Mobitel", category: "Tehnologija", price: 1000 },
    { name: "Kopacke", category: "Sport", price: 300 },
    { name: "Lopta", category: "Sport", price: 100 },
    { name: "Sofa", category: "Namjestaj", price: 1400 },
    { name: "Sat", category: "Tehnologija", price: 400 }
  ]

  get filteredProducts() {
    return this.products.filter(product =>
      product.name.toLowerCase().includes(this.userInput.trim().toLowerCase())
    )
  }
}
