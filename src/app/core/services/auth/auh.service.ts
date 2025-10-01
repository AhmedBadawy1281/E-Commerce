import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { jwtDecode } from 'jwt-decode';
import { User } from '../../interfaces/user';
import { MyPlatformService } from '../platformBrowser/my-platform.service';

@Injectable({
  providedIn: 'root',
})
export class AuhService {
  userData = new BehaviorSubject<any>(null);
  private myPlatformService: MyPlatformService = inject(MyPlatformService);

  constructor(private httpClient: HttpClient) {
    if (this.myPlatformService.checkPlatFormBrowser()) {
      if (localStorage.getItem('userToken')) {
        this.setUserData();
      }
    }
  }

  registerAPI(bodyData: object): Observable<any> {
    return this.httpClient.post(`${environment.baseUrl}auth/signup`, bodyData);
  }
  loginAPI(bodyData: object): Observable<any> {
    return this.httpClient.post(`${environment.baseUrl}auth/signin`, bodyData);
  }

  setUserData() {
    if (localStorage.getItem('userToken')) {
      this.userData.next(jwtDecode(localStorage.getItem('userToken')!));
    } else {
      this.userData.next(null);
    }
  }
}
