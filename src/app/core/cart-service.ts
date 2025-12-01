import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cart: any[] = [];

  constructor() {}

  addToCart(product: any) {
    const existingProduct = this.cart.find(item => item.id === product.id);
    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      this.cart.push({ ...product, quantity: 1 });
    }
  }

  getCartItems() {
    return this.cart;
  }

  isProductInCart(productId: number): boolean {
    return this.cart.some(item => item.id === productId);
  }

  removeFromCart(productId: number) {
    this.cart = this.cart.filter(item => item.id !== productId);
  }

  clearCart() {
    this.cart = [];
  }

  getTotalCost() {
    return this.cart.reduce((total, item) => total + item.price * item.quantity, 0);
  }
}
