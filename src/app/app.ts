import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FlowbiteService } from '../app/core/services/flowbite/flowbite';
import { initFlowbite } from 'flowbite';
import { NavbarComponent } from "./layout/navbar/navbar.component";
import { FooterComponent } from "./layout/footer/footer.component";
import { NgxSpinnerModule } from "ngx-spinner";
import { NgxSpinnerService } from "ngx-spinner";
import {TranslatePipe, TranslateDirective, TranslateService} from '@ngx-translate/core';
import { MyPlatformService } from './core/services/platformBrowser/my-platform.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, FooterComponent, NgxSpinnerModule, TranslatePipe, TranslateDirective],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ngx-translate-demo-standalone');
  private translate = inject(TranslateService);
  private myPlatformService = inject(MyPlatformService);
  private ngxSpinnerService:NgxSpinnerService = inject(NgxSpinnerService);
  constructor(private flowbiteService: FlowbiteService) {}

  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
  }
}
