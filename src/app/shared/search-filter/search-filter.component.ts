import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { DataService } from '../../core/data.service';

@Component({
  selector: 'app-search-filter',
  templateUrl: './search-filter.component.html',
  styleUrls: ['./search-filter.component.css']
})
export class SearchFilterComponent implements OnInit {
  @Output() search = new EventEmitter<{ query: string; category: string }>();

  query: string = '';
  category: string = '';
  categories: any[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.getProducts().subscribe((products) => {
      this.categories = [...new Set(products.map((p: any) => p.category))];
    });
  }

  onSearch(): void {
    this.search.emit({ query: this.query, category: this.category });
  }
}
