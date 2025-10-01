import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../../core/services/product/product.service';
import { Product } from '../../../core/interfaces/product';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss'
})
export class ProductDetailsComponent {

  private activatedRoute : ActivatedRoute = inject(ActivatedRoute);
  private productService : ProductService = inject(ProductService);
  product = signal<Product>({} as Product);
  pId : string|null ="";

  ngOnInit(): void{
    this.activatedRoute.paramMap.subscribe((p)=>{
        this.pId = p.get('id');

        this.productService.getSpecProduct(this.pId).subscribe({
            next: (res)=>{
              this.product.set(res.data);
              console.log(res);
            },
            error: (err)=>{
              console.log(err)
            }
        })
    })
  }

}
