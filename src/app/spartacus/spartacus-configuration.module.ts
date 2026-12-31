import { NgModule } from '@angular/core';
import { translationChunksConfig, translationsEn, translationsHi } from '@spartacus/assets';
import { AuthConfig, I18nConfig, SiteContextConfig, provideConfig, provideConfigFactory } from '@spartacus/core';
import { defaultCmsContentProviders, layoutConfigFactory, mediaConfig } from '@spartacus/storefront';

/** The addresses of SAP Commerce are not here: Spartacus reads them from the meta tags in index.html. */
@NgModule({
  providers: [
    provideConfigFactory(layoutConfigFactory),
    provideConfig(mediaConfig),
    ...defaultCmsContentProviders,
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
  ],
})
export class SpartacusConfigurationModule {}
