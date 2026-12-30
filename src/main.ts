import { provideHttpClient, withFetch, withInterceptorsFromDi } from '@angular/common/http';
import { Component, importProvidersFrom, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { StorefrontComponent } from '@spartacus/storefront';
import { AppModule } from './app/app.module';

@Component({ selector: 'app-root', template: '<cx-storefront></cx-storefront>', imports: [StorefrontComponent] })
class AppComponent {}

bootstrapApplication(AppComponent, {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideHttpClient(withFetch(), withInterceptorsFromDi()),
    importProvidersFrom(AppModule),
  ],
}).catch((error) => console.error(error));
