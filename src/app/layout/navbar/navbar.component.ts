import { Component, inject, OnInit, signal } from '@angular/core';
import { initFlowbite } from 'flowbite';
import { FlowbiteService } from '../../core/services/flowbite/flowbite';
import { Router, RouterLink } from '@angular/router';
import { AuhService } from '../../core/services/auth/auh.service';
import {TranslatePipe, TranslateDirective, TranslateService} from '@ngx-translate/core';
import { MyPlatformService } from '../../core/services/platformBrowser/my-platform.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, TranslatePipe, TranslateDirective],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent implements OnInit {
  isLogin = signal<boolean>(false);
  private auhService: AuhService = inject(AuhService);
  private myPlatformService = inject(MyPlatformService);
  private router: Router = inject(Router);
  private translate = inject(TranslateService);

  constructor(private flowbiteService: FlowbiteService) {}
  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
    this.auhService.userData.subscribe({
      next: () => {
        if (this.auhService.userData.getValue() == null) {
          this.isLogin.set(false);
        } else {
          this.isLogin.set(true);
        }
      },
    });


    if(this.myPlatformService.checkPlatFormBrowser()){
      if(localStorage.getItem('lang')){
         this.translate.use(localStorage.getItem('lang')!);

         if(localStorage.getItem('lang') == "en"){
          document.body.dir = "ltr";
         }else if(localStorage.getItem('lang') == "ar"){
          document.body.dir = "rtl";
         }
      }
    }
  }

  // checkLogin() {
  //   this.auhService.userData.subscribe({
  //     next: (res) => {
  //       console.log(this.auhService.userData.getValue());
  //       if (this.auhService.userData.getValue() == null) {
  //         this.isLogin.set(false);
  //       } else {
  //         this.isLogin.set(true);
  //       }
  //     },
  //   });
  // }

  logout() {
    localStorage.removeItem('userToken');
    this.auhService.userData.next(null);
    this.router.navigate(['/login']);
  }

  useLanguage(language:string): void{

    localStorage.setItem('lang', language);

    this.translate.use(language);
    if(language == 'en'){
      document.body.dir = 'ltr';
    }else if(language == 'ar'){
      document.body.dir = 'rtl';
    }
  }
}
