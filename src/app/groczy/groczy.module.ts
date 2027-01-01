import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { I18nConfig, provideConfig } from '@spartacus/core';
import { ShoppingAssistantConfig, ShoppingAssistantModule } from '@amitpanwar/agentic-shopping-assistant-sap';
import { EasyGoogleLoginModule } from '@amitpanwar/easy-google-login-sap';
import { GroczyBannersModule } from '@amitpanwar/groczy-banners-sap';
import { BuyAgainModule } from '@amitpanwar/groczy-buy-again-sap';
import { DetailsModule } from '@amitpanwar/groczy-details-sap';
import { GstModule } from '@amitpanwar/groczy-gst-sap';
import { PayModule } from '@amitpanwar/groczy-pay-sap';
import { SlotsModule } from '@amitpanwar/groczy-slots-sap';
import { SubstitutesModule } from '@amitpanwar/groczy-substitutes-sap';
import { AnonymousConsentsInterceptor } from './anonymous-consents.interceptor';
import { assistantTexts } from './assistant-texts';
import { indianTexts } from './indian-texts';

/** What Groczy adds to Spartacus. It comes after SpartacusModule, so its texts replace those of Spartacus. */
@NgModule({
  imports: [
    GroczyBannersModule,
    GstModule,
    DetailsModule,
    SlotsModule,
    PayModule,
    SubstitutesModule,
    BuyAgainModule,
    ShoppingAssistantModule,
    EasyGoogleLoginModule,
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AnonymousConsentsInterceptor, multi: true },
    provideConfig(<I18nConfig>{ i18n: { resources: indianTexts } }),
    provideConfig(<I18nConfig>{ i18n: { resources: assistantTexts } }),
    // English sounds as in India. An answer in Hindi gets a Hindi voice on English pages too.
    provideConfig(<ShoppingAssistantConfig>{ shoppingAssistant: { locales: { groczy: { en: 'en-IN' } }, answers: { groczy: ['en', 'hi'] } } }),
  ],
})
export class GroczyModule {}
