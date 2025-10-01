import { Component, inject, Input } from '@angular/core';
import { Product } from '../../../core/interfaces/product';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart/cart.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-card',
  imports: [ RouterLink ],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {
@Input() oneProduct : Product = {} as Product;

private cartService : CartService = inject(CartService);
private toastrService : ToastrService = inject(ToastrService);

addCard(pId:string){
    this.cartService.addToCart(pId).subscribe({
      next:(res)=>{
        // alert(res.message);
        this.toastrService.success(res.message, "Cart Operations!")
      },
      error:(err)=>{
        console.log(err);
      }
    })
}
}
