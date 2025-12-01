import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DataService } from '../../../core/data.service';
import { AuthService } from '../../../core/auth.service';
import { CartService } from 'src/app/core/cart-service';
@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  
  products: any[] = [];
  filteredProducts: any[] = [];

  constructor(
    private dataService: DataService,
    private authService: AuthService,
    private router: Router,
    private cartService : CartService
  ) {}

  ngOnInit(): void {
    this.dataService.getProducts().subscribe(
      (data) => {
        this.products = data;
        this.filteredProducts = data;
      },
      (error) => {
        console.error('❌ Error fetching products:', error);
      }
    );
  }

onSearch(filterData: { query: string; category: string }): void {
  this.filteredProducts = this.products.filter(product =>
    product.name.toLowerCase().includes(filterData.query.toLowerCase()) &&
    (filterData.category === '' || product.category === filterData.category)
  );
}
  viewProduct(id: number): void {
    this.router.navigate([`/inventory/product-detail/${id}`]);
  }

  editProduct(id: number): void {
    this.router.navigate([`/inventory/update-product/${id}`]);
  }
  addToCart(product: any) {
    if (this.cartService.isProductInCart(product.id)) {
      if (confirm(`${product.name} is already in your cart. Do you want to add it again?`)) {
        this.cartService.addToCart(product);
        alert(`${product.name} added to cart again! 🛒`);
      }
    } else {
      this.cartService.addToCart(product);
      alert(`${product.name} added to cart! 🛒`);
    }
  }

  goToCart() {
    this.router.navigate(['/inventory/cart']);
  }
  deleteProduct(id: number): void {
    if (!this.authService.isLoggedIn()) {
      alert('⚠️ You must be logged in to delete a product!');
      this.router.navigate(['/auth/sign-in']);
      return;
    }

    if (confirm('🗑️ Are you sure you want to delete this product?')) {
      this.dataService.deleteProduct(id).subscribe(() => {
        this.products = this.products.filter(product => product.id !== id);
        this.filteredProducts = this.filteredProducts.filter(product => product.id !== id);
      });
    }
  }

  
}
