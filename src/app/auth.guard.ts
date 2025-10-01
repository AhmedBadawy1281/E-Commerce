import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { MyPlatformService } from './core/services/platformBrowser/my-platform.service';

export const authGuard: CanActivateFn = (route, state) => {

  let router : Router = inject(Router);
  let myPlatformService : MyPlatformService = inject(MyPlatformService);

  if(myPlatformService.checkPlatFormBrowser()){
    if(localStorage.getItem('userToken')){
    return true;
  }
    return router.createUrlTree(['/login']);

  }
return router.createUrlTree(['/login']);
};
