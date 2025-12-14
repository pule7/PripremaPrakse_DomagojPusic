import { Component, OnInit } from '@angular/core';
import { Product } from '../../../models/product.model';
import { ProductService } from '../../../services/product.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product',
  imports: [FormsModule, CommonModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
  standalone: true
})
export class ProductComponent implements OnInit {

  products: Product[] = [];
  userInput: string = "";
  userCategoryChoice: string = "";

  categories: string[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit() {

    this.products = this.productService.getProducts();
    this.categories = [...new Set(this.products.map(product => product.category))];
  }

  get filteredProducts(): Product[] {
    return this.products.filter(product =>
      product.name.toLowerCase().includes(this.userInput.trim().toLowerCase()) &&
      (this.userCategoryChoice === "" || product.category === this.userCategoryChoice)
    );
  }
}
