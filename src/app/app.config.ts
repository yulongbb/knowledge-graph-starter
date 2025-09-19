import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { NbSidebarModule, NbThemeModule, NbMenuModule } from '@nebular/theme';
import { CoreModule } from './@core/core.module';
import { ThemeModule } from './@theme/theme.module';
import { HttpClientModule } from '@angular/common/http';
import { NbAuthModule } from '@nebular/auth';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideClientHydration(),
    importProvidersFrom(
      CoreModule.forRoot(),
      ThemeModule.forRoot(),
      NbSidebarModule.forRoot(),
      NbMenuModule.forRoot(),
      HttpClientModule,
    )
  ]
};

