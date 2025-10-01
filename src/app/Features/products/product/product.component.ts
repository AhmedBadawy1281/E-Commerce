import { Component, inject, signal } from '@angular/core';
import { ProductsSharedComponent } from '../../../shared/components/products-shared/products-shared.component';
import { Product } from '../../../core/interfaces/product';
import { ProductService } from '../../../core/services/product/product.service';

@Component({
  selector: 'app-product',
  imports: [ProductsSharedComponent],
  templateUrl: './product.component.html',
  styleUrl: './product.component.scss'
})
export class ProductComponent {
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
