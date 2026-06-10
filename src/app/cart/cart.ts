import { ChangeDetectorRef, Component } from '@angular/core';
import { Api } from '../services/api';
import { CartItem } from '../menu/product';

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  constructor(
    private api: Api,
    private cdr: ChangeDetectorRef,
  ) {}

  cartItems: CartItem[] = [];

  ngOnInit(): void {
    this.getCart();
  }

  getCart(): void {
    this.api.getCart().subscribe({
      next: (data: any) => {
        this.cartItems = data;
      },
      error: (err) => {
        console.error('Cart error:', err);
      },
    });
  }
}
