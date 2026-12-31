import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http: HttpClient) {}

  getProducts() {
    return this.http.get('https://dummyjson.com/products' , {
      params :{
        sortBy: 'name',
        order: 'asc'
      },
      headers: {
        Authorization: "ACCESS_TOKEN"
      }
    })
  }
  getProductDetails(id: string) {
    return this.http.get('https://dummyjson.com/products/{id}')
  }
  addProduct(data: any) {
    return this.http.post('https://dummyjson.com/products' , data )
  }
}


