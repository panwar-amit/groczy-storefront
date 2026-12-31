import { NgModule } from '@angular/core';
import { orderTranslationChunksConfig, orderTranslationsEn, orderTranslationsHi } from '@spartacus/order/assets';
import { ORDER_FEATURE, OrderRootModule } from '@spartacus/order/root';
import { CmsConfig, I18nConfig, provideConfig } from '@spartacus/core';

@NgModule({
  imports: [OrderRootModule],
  providers: [
    provideConfig(<CmsConfig>{
      featureModules: {
        [ORDER_FEATURE]: { module: () => import('@spartacus/order').then((m) => m.OrderModule) },
      },
    }),
    provideConfig(<I18nConfig>{
      i18n: { resources: { en: orderTranslationsEn, hi: orderTranslationsHi }, chunks: orderTranslationChunksConfig },
    }),
  ],
})
export class OrderFeatureModule {}
