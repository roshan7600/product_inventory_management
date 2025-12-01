import { Component } from '@angular/core';
import { CartService } from '../../../core/cart-service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {
  cartItems: any[] = [];
  totalCost: number = 0;

  constructor(private cartService: CartService) {
    this.loadCart();
  }


  loadCart() {
    this.cartItems = this.cartService.getCartItems();
    this.totalCost = this.cartService.getTotalCost();
  }

  removeItem(productId: number) {
    this.cartService.removeFromCart(productId);
    this.loadCart();
  }
  checkout(): void {
    alert('✅ Thank you! Happy Shopping! 🛍️');
    this.clearCart(); // Clear the cart after checkout
  }
  
  clearCart() {
    this.cartService.clearCart();
    this.loadCart();
  }
}
