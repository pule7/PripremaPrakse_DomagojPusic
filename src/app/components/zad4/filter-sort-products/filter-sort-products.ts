import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../../../models/product.model';
import { ProductService } from '../../../services/product.service';

@Component({
  selector: 'app-filter-sort-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './filter-sort-products.html',
  styleUrls: ['./filter-sort-products.css']
})
export class FilterSortProductsComponent implements OnInit {
  products: Product[] = [];

  
  userInput: string = "";
  userCategoryChoice: string = "";
  minPrice: number | null = null;
  maxPrice: number | null = null;

  sortOption: string = "nameAZ";

  categories: string[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.products = this.productService.getProducts();

    this.categories = [...new Set(this.products.map(product => product.category))];
  }

  get filteredProducts(): Product[] {
    let text = this.userInput.trim().toLowerCase();

    let filtered = this.products.filter(product => {
      const matchesText = !text || product.name.toLowerCase().includes(text);
      const matchesCategory = !this.userCategoryChoice || product.category === this.userCategoryChoice;
      const matchesMin = this.minPrice === null || this.minPrice === undefined || isNaN(this.minPrice) ? true : product.price >= this.minPrice;
      const matchesMax = this.maxPrice === null || this.maxPrice === undefined || isNaN(this.maxPrice) ? true : product.price <= this.maxPrice;

      return matchesText && matchesCategory && matchesMin && matchesMax;
    });

    switch (this.sortOption) {
      case "nameAZ":
        filtered = filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "nameZA":
        filtered = filtered.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "priceGoesUp":
        filtered = filtered.sort((a, b) => a.price - b.price);
        break;
      case "priceGoesDown":
        filtered = filtered.sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }

    return filtered;
  }

  reset(): void {
    this.userInput = "";
    this.userCategoryChoice = "";
    this.minPrice = null;
    this.maxPrice = null;
    this.sortOption = "nameAZ";
  }
}

