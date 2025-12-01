import { Component, OnInit} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DataService } from '../../../core/data.service';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {

  product: any | null = null;

  constructor(private route: ActivatedRoute, private dataService: DataService) {}

  ngOnInit(): void {
    const productId = Number(this.route.snapshot.paramMap.get('id'));

    this.dataService.getProducts().subscribe(
      (products: any[]) => {
        this.product = products.find((p) => p.id === productId) || null;
      },
      (error) => {
        console.error('❌ Error fetching product:', error);
        this.product = null;
      }
    );
  }
}
