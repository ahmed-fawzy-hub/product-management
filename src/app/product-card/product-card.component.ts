import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { DatePipe, JsonPipe, NgClass, NgFor, NgStyle, UpperCasePipe } from '@angular/common';
import { faStar as faSolidStar } from '@fortawesome/free-solid-svg-icons';
import { Router, RouterLink } from '@angular/router';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [NgClass, NgStyle, UpperCasePipe, DatePipe, JsonPipe , RouterLink],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent {
  @Input() productItem: any;
  @Output() sendToParent = new EventEmitter<number>();
  
  constructor(private router: Router, private cartService: CartService) {}
  
  handleDeleteProduct(id: number) {
    console.log('FROM CHILD', id);
    this.sendToParent.emit(id);
  }
  
  handleRedirect(id: number) {
    this.router.navigate(['/product-details', id]);
  }getFlooredRating(rating: number): number[] {
  return new Array(Math.round(rating));
}
addToCart(product: any): void {
  this.cartService.addToCart(product);
}

}

