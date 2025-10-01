import { Component, inject, signal } from '@angular/core';
import { CategoryService } from '../../../core/services/category/category.service';
import { Category } from '../../../core/interfaces/category';

@Component({
  selector: 'app-categories',
  imports: [],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss'
})
export class CategoriesComponent {
allCategories = signal<Category[]>([]);
  private categoryService : CategoryService = inject(CategoryService);

ngOnInit(): void{
this.categoryService.getAllCategories().subscribe({
  next: (res)=>{
    this.allCategories.set(res.data);
    console.log(res);
  },
  error: (err) => {
    console.log(err);
  }
})
}
}
