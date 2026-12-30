import { NgModule } from '@angular/core';
import { translationChunksConfig, translationsEn, translationsHi } from '@spartacus/assets';
import { ShoppingAssistantConfig } from 'agentic-shopping-assistant-sap';
import { AuthConfig, I18nConfig, OccConfig, SiteContextConfig, provideConfig, provideConfigFactory } from '@spartacus/core';
import { defaultCmsContentProviders, layoutConfigFactory, mediaConfig } from '@spartacus/storefront';

const backend = document.querySelector<HTMLMetaElement>('meta[name=groczy-backend]')?.content || location.origin;

@NgModule({
  providers: [
    provideConfigFactory(layoutConfigFactory),
    provideConfig(mediaConfig),
    ...defaultCmsContentProviders,
    provideConfig(<OccConfig>{ backend: { occ: { baseUrl: backend }, media: { baseUrl: backend } } }),
    provideConfig(<SiteContextConfig>{
      context: {
        baseSite: ['groczy'],
        language: ['en', 'hi'],
        currency: ['INR'],
        urlParameters: ['language'],
      },
    }),
    // The client that the easy extension groczysignin creates. It is public: there is no secret to keep.
    provideConfig(<AuthConfig>{
      authentication: {
        client_id: 'groczy_storefront',
        initializerOptions: { addBaseSiteToRedirectUri: false, baseSiteSuffix: false },
      },
    }),
    provideConfig(<I18nConfig>{
      i18n: { resources: { en: translationsEn, hi: translationsHi }, chunks: translationChunksConfig, fallbackLang: 'en' },
    }),
    // English sounds as in India. An answer in Hindi gets a Hindi voice on English pages too.
    provideConfig(<ShoppingAssistantConfig>{ shoppingAssistant: { locales: { groczy: { en: 'en-IN' } }, answers: { groczy: ['en', 'hi'] } } }),
  ],
})
export class ConfigurationModule {}
