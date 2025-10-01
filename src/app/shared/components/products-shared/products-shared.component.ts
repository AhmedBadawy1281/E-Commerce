import { Component, inject, Input, signal } from '@angular/core';
import { Product } from '../../../core/interfaces/product';
import { JsonPipe } from '@angular/common';
import { CardComponent } from "../card/card.component";
import { RouterLink } from '@angular/router';
import { ProductService } from '../../../core/services/product/product.service';


@Component({
  selector: 'app-products-shared',
  imports: [CardComponent, RouterLink],
  templateUrl: './products-shared.component.html',
  styleUrl: './products-shared.component.scss'
})
export class ProductsSharedComponent {
  @Input() products : Product[] = [];

  allProducts = signal<Product[]>([]);
  private productService : ProductService = inject(ProductService);
  
ngOnInit(): void{
this.productService.getAllProducts().subscribe({
  next: (res)=>{
    this.allProducts.set(res.data);
    console.log(res);
  },
  error: (err) => {
    console.log(err);
  }
})
}
}
