import { Component, inject, signal } from '@angular/core';
import { CartService } from '../../../core/services/cart/cart.service';
import { Toast, ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';


@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent {

  private cartService:CartService = inject(CartService);
  private toastrService:ToastrService = inject(ToastrService);
  private router:Router = inject(Router);
  allCartProducts = signal<any[]>([]);
  totalPrice = signal<string>('');
  cartId = signal<string>('');

  ngOnInit(): void{
    this.getAllCart();
  }

  getAllCart(){
    this.cartService.getAllCart().subscribe({
      next:(res)=>{
        this.allCartProducts.set(res.data.products);
        this.totalPrice.set(res.data.totalCartPrice);
        this.cartId.set(res.cartId);
        console.log(res);
      },
      error:(err)=>{
        console.log(err);
      }
    });
  };


  removeItem(pId:string){
    this.cartService.deleteSpecProduct(pId).subscribe({
      next:(res)=>{
        // console.log(res);
        this.toastrService.success("Cart Item Deleted Succsfully", "Cart Operations!");
        this.getAllCart();
      },
      error:(err)=>{
        console.log(err);
      }
    })
  };

  updateCount(pId:string , pCount:number){
    if(pCount <= 0){
      this.removeItem(pId);
    }
    else{
      this.cartService.updateCart(pId,pCount).subscribe({
      next:(res)=>{
        this.toastrService.success("Cart Item Updated Succsfully", "Cart Operations!");
        this.getAllCart();
      },
      error:(err)=>{
        console.log(err);
      }
    });
    }
  };

  clearItems(){
    let userRes = confirm("Are You Sure");
    if(userRes){
      this.cartService.deleteAllProducts().subscribe({
      next:(res)=>{
        console.log(res);
        this.toastrService.success("Cart Cleared Succsfully", "Cart Operations!");
        this.getAllCart();
      },
      error:(err)=>{
        console.log(err);
      }
    });
    }
  };

  requestOrder(){
    this.router.navigate(['/order', this.cartId()])
  };
}
