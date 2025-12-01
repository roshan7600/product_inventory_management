import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
    private apiUrl = 'https://your-server.com/api/products'; // Change this URL
    private imageUploadUrl = 'https://your-server.com/api/upload-image'; // Change this URL
  
    constructor(private http: HttpClient) {}
  
    uploadImage(formData: FormData): Observable<any> {
      return this.http.post<any>(this.imageUploadUrl, formData);
    }
  
    getProducts(): Observable<any[]> {
      return this.http.get<any[]>(this.apiUrl);
    }
  
    addProduct(product: any): Observable<any> {
      return this.http.post<any>(this.apiUrl, product);
    }
}
