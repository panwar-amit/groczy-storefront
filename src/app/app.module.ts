import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule } from '@ngrx/store';
import { I18nConfig, provideConfig } from '@spartacus/core';
import { AppRoutingModule, BaseStorefrontModule } from '@spartacus/storefront';
import { ShoppingAssistantModule } from 'agentic-shopping-assistant-sap';
import { EasyGoogleLoginModule } from 'easy-google-login-sap';
import { GroczyBannersModule } from 'groczy-banners-sap';
import { BuyAgainModule } from 'groczy-buy-again-sap';
import { DetailsModule } from 'groczy-details-sap';
import { GstModule } from 'groczy-gst-sap';
import { PayModule } from 'groczy-pay-sap';
import { SlotsModule } from 'groczy-slots-sap';
import { SubstitutesModule } from 'groczy-substitutes-sap';
import { AnonymousConsentsInterceptor } from './anonymous-consents.interceptor';
import { assistantTexts } from './assistant-texts';
import { ConfigurationModule } from './configuration.module';
import { FeaturesModule } from './features.module';

@NgModule({
  imports: [
    StoreModule.forRoot({}),
    AppRoutingModule,
    EffectsModule.forRoot([]),
    BaseStorefrontModule,
    FeaturesModule,
    GroczyBannersModule,
    GstModule,
    DetailsModule,
    SlotsModule,
    PayModule,
    SubstitutesModule,
    BuyAgainModule,
    ShoppingAssistantModule,
    EasyGoogleLoginModule,
    ConfigurationModule,
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AnonymousConsentsInterceptor, multi: true },
    provideConfig(<I18nConfig>{ i18n: { resources: assistantTexts } }),
  ],
})
export class AppModule {}
