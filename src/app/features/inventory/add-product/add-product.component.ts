import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DataService } from '../../../core/data.service';

@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.css']
})
export class AddProductComponent {
 
//   constructor(private dataService: DataService, private router: Router) {}

// onAdd(form: any): void {
//   if (form.valid) {
//     const newProduct = { ...form.value };
    
//     this.dataService.getProducts().subscribe((products: any[]) => {
//       const existingProduct = products.find(product => 
//         product.name === newProduct.name &&
//         product.description === newProduct.description &&
//         product.manufacturer === newProduct.manufacturer &&
//         product.price === newProduct.price
//       );

//       if (existingProduct) {
//         // Increase the quantity of the existing product
//         const updatedProduct = { ...existingProduct, quantity: existingProduct.quantity + newProduct.quantity };
//         this.dataService.updateProduct(updatedProduct).subscribe(
//           () => {
//             alert('✅ Product already exists. Quantity updated successfully!');
//             this.router.navigate(['/inventory']);
//           },
//           (error) => {
//             alert('❌ Failed to update product quantity. Please try again.');
//             console.error(error);
//           }
//         );
//       } else {
//         // Add a new product
//         newProduct.id = Date.now();
//         this.dataService.addProduct(newProduct).subscribe(
//           () => {
//             alert('✅ Product added successfully!');
//             this.router.navigate(['/inventory']);
//           },
//           (error) => {
//             alert('❌ Failed to add product. Please try again.');
//             console.error(error);
//           }
//         );
//       }
//     });
//   } else {
//     alert('⚠️ Please fill in all required fields.');
//   }
// }
constructor(private dataService: DataService, private router: Router) {}

  onAdd(form: any): void {
    if (form.valid) {
      const newProduct = { ...form.value };

      this.dataService.getProducts().subscribe((products: any[]) => {
        const existingProduct = products.find(product => 
          product.name === newProduct.name &&
          product.description === newProduct.description &&
          product.manufacturer === newProduct.manufacturer &&
          product.price === newProduct.price
        );

        if (existingProduct) {
          // Update quantity of existing product
          const updatedProduct = { 
            ...existingProduct, 
            quantity: existingProduct.quantity + newProduct.quantity 
          };

          this.dataService.updateProduct(updatedProduct).subscribe(
            () => {
              alert('✅ Product already exists. Quantity updated successfully!');
              this.router.navigate(['/inventory']);
            },
            (error) => {
              alert('❌ Failed to update product quantity. Please try again.');
              console.error(error);
            }
          );
        } else {
          // Add new product with an image URL
          newProduct.id = Date.now();
          this.dataService.addProduct(newProduct).subscribe(
            () => {
              alert('✅ Product added successfully!');
              this.router.navigate(['/inventory']);
            },
            (error) => {
              alert('❌ Failed to add product. Please try again.');
              console.error(error);
            }
          );
        }
      });
    } else {
      alert('⚠️ Please fill in all required fields.');
    }
}
}
