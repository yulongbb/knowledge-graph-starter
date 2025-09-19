import { NgModule } from '@angular/core';
import { NgxAuthRoutingModule } from './auth-routing.module';
import { NgxLoginComponent } from './login/login.component';
import { ThemeModule } from '../@theme/theme.module';
import { NgxAuthComponent } from './auth.component';



@NgModule({
  imports: [
    ThemeModule,
    NgxAuthRoutingModule,
  ],
  declarations: [
    NgxAuthComponent,
    NgxLoginComponent
  ],
})
export class NgxAuthModule {
}