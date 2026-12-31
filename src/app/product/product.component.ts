import { Component } from '@angular/core';
import productData from '../../../products.json';
import { Type } from '../type';
import { faCoffee } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgClass, NgFor } from '@angular/common';
import { faStar as faSolidStar } from '@fortawesome/free-solid-svg-icons';
import { ProductCardComponent } from "../product-card/product-card.component";
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';
@Component({
  selector: 'app-product',
  standalone: true,
  imports: [FontAwesomeModule, NgFor, NgClass, ProductCardComponent],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent {
  
  products: any;

  constructor(private productService: ProductService,private cartService: CartService) {}

  ngOnInit() {
    this.productService
      .getProducts()
      .subscribe((res: any) => (this.products = res.products));
  }

  reciveFromChild(id: number) {
    console.log('FROM PARENT', id);
    this.products = this.products.filter(
      (product: any) => product.id !== id
    );
  }
  addToCart(product: any): void {
    this.cartService.addToCart(product);
  }

}
