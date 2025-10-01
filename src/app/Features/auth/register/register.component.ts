import { Component, inject, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AuhService } from '../../../core/services/auth/auh.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {

  private auth : AuhService = inject(AuhService);
  private router : Router = inject(Router);
  errorMessage = signal<string>("");
  isLoading = signal<boolean>(false);

  registerForm: FormGroup = new FormGroup(
    {
      name: new FormControl(null, [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(20),
      ]),
      email: new FormControl(null, [Validators.required, Validators.email]),
      password: new FormControl(null, [
        Validators.required,
        Validators.pattern(/^[A-Z][a-z][0-9]{6}$/),
      ]),
      rePassword: new FormControl(null, [
        Validators.required,
        Validators.pattern(/^[A-Z][a-z][0-9]{6}$/),
      ]),
      phone: new FormControl(null, [
        Validators.required,
        Validators.pattern(/^(01)[015][0-9]{8}$/),
      ]),
    },
    this.confirmPassword
  );

  confirmPassword(g: any) {
    if (g.get('password').value === g.get('rePassword').value) {
      return null;
    } else {
      return { notMatched: true };
    }
  }



  registerSubmit() {
    if (this.registerForm.valid) {
      this.isLoading.set(true);

this.auth.registerAPI(this.registerForm.value).subscribe({
  next : (res:any)=>{
    if(res.message == "success"){
      this.isLoading.set(false);

      this.router.navigate(['/login']);
    }
  },
  error : (err:any)=>{
    console.log(err.error.message);
    this.errorMessage.set(err.error.message);
    this.isLoading.set(false);
  },
})
    }
  }
}
