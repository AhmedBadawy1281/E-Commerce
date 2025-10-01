import { Component, inject, Input, signal } from '@angular/core';
import { Brand } from '../../../core/interfaces/brand';
import { BrandService } from '../../../core/services/brand/brand.service';


@Component({
  selector: 'app-brands',
  imports: [],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.scss'
})
export class BrandsComponent {
  allBrands = signal<Brand[]>([]);
  private brandService : BrandService = inject(BrandService);

ngOnInit(): void{
this.brandService.getAllBrands().subscribe({
  next: (res)=>{
    this.allBrands.set(res.data);
    console.log(res);
  },
  error: (err) => {
    console.log(err);
  }
})
}

}
