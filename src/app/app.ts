import { Component, signal } from '@angular/core';
import { Counter } from "./components/zad1/counter/counter";
import { FilterProducts } from "./components/zad2/filter-products/filter-products";
import { ProductComponent } from './components/zad3/product/product';
import { FilterSortProductsComponent } from './components/zad4/filter-sort-products/filter-sort-products';
@Component({
  selector: 'app-root',
  imports: [Counter, FilterProducts, ProductComponent, FilterSortProductsComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('PripremaPrakse_DomagojPusic');
}
