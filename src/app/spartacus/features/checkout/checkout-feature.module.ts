import { NgModule } from '@angular/core';
import { checkoutTranslationChunksConfig, checkoutTranslationsEn, checkoutTranslationsHi } from '@spartacus/checkout/base/assets';
import { CHECKOUT_FEATURE, CheckoutConfig, CheckoutRootModule } from '@spartacus/checkout/base/root';
import { CmsConfig, I18nConfig, provideConfig } from '@spartacus/core';

@NgModule({
  imports: [CheckoutRootModule],
  providers: [
    provideConfig(<CmsConfig>{
      featureModules: {
        [CHECKOUT_FEATURE]: { module: () => import('@spartacus/checkout/base').then((m) => m.CheckoutModule) },
      },
    }),
    provideConfig(<I18nConfig>{
      i18n: { resources: { en: checkoutTranslationsEn, hi: checkoutTranslationsHi }, chunks: checkoutTranslationChunksConfig },
    }),
    // Buying without an account. SAP Commerce allows it for each site; Spartacus shows it only with this.
    provideConfig(<CheckoutConfig>{ checkout: { guest: true } }),
  ],
})
export class CheckoutFeatureModule {}
