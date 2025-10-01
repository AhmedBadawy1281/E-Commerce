import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CheckoutService } from '../../../../core/services/checkout/checkout.service';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-order',
  imports: [ ReactiveFormsModule ],
  templateUrl: './order.component.html',
  styleUrl: './order.component.scss'
})
export class OrderComponent {

  private checkoutService:CheckoutService = inject(CheckoutService);
  private activatedRoute:ActivatedRoute = inject(ActivatedRoute);
  cartId = signal<string|null>("");

  addressForm : FormGroup = new FormGroup({
    details:new FormControl(null),
    phone:new FormControl(null),
    city:new FormControl(null),
  });

  ngOnInit(): void{
    this.activatedRoute.paramMap.subscribe((p)=>{
      this.cartId.set(p.get('cartId'));
    })
  }

  checkout(){
    this.addressForm.value;

    this.checkoutService.checkoutSession(this.cartId(), this.addressForm.value).subscribe({
        next:(res)=>{
          console.log(res);
          window.location.href = res.session.url
        },
        error:(err)=>{
          console.log(err);
        }
    })
  }

}
