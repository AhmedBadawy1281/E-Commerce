import { HttpInterceptorFn } from '@angular/common/http';
import { MyPlatformService } from '../../services/platformBrowser/my-platform.service';
import { inject } from '@angular/core';

export const headerInterceptor: HttpInterceptorFn = (req, next) => {
  let myPlatformService : MyPlatformService = inject(MyPlatformService);

  if(myPlatformService.checkPlatFormBrowser()){
    if(localStorage.getItem('userToken')){
      let header:any = {token : localStorage.getItem('userToken')};

      req = req.clone({
      setHeaders : header,
    });
    }
  }

  return next(req);
};
