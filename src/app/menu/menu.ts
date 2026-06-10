import { ChangeDetectorRef, Component } from '@angular/core';
import { Api } from '../services/api';
import { Category, Product } from './product';

@Component({
  selector: 'app-menu',
  imports: [],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {
  constructor(
    private api: Api,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.api.getProducts().subscribe((res: any) => {
      console.log(res);
      this.products = res;
      this.cdr.detectChanges();
    });

    this.api.getCategories().subscribe((res: any) => {
      console.log(res);
      this.categories = res;
      this.cdr.detectChanges();
    });
  }

  products: Product[] = [];

  categories: Category[] = [];

  filterByCat(id: number) {
    this.api.getCategoryById(id).subscribe((res: any) => {
      this.products = res.products;
      this.cdr.detectChanges();
    });
  }
}
