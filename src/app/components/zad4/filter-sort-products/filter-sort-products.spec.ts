import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilterSortProducts } from './filter-sort-products';

describe('FilterSortProducts', () => {
  let component: FilterSortProducts;
  let fixture: ComponentFixture<FilterSortProducts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilterSortProducts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FilterSortProducts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
