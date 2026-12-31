import { NgModule } from '@angular/core';
import { userAccountTranslationChunksConfig, userAccountTranslationsEn, userAccountTranslationsHi } from '@spartacus/user/account/assets';
import { USER_ACCOUNT_FEATURE, UserAccountRootModule } from '@spartacus/user/account/root';
import { userProfileTranslationChunksConfig, userProfileTranslationsEn, userProfileTranslationsHi } from '@spartacus/user/profile/assets';
import { USER_PROFILE_FEATURE, UserProfileRootModule } from '@spartacus/user/profile/root';
import { CmsConfig, I18nConfig, provideConfig } from '@spartacus/core';

@NgModule({
  imports: [UserAccountRootModule, UserProfileRootModule],
  providers: [
    provideConfig(<CmsConfig>{
      featureModules: {
        [USER_ACCOUNT_FEATURE]: { module: () => import('@spartacus/user/account').then((m) => m.UserAccountModule) },
        [USER_PROFILE_FEATURE]: { module: () => import('@spartacus/user/profile').then((m) => m.UserProfileModule) },
      },
    }),
    provideConfig(<I18nConfig>{
      i18n: { resources: { en: userAccountTranslationsEn, hi: userAccountTranslationsHi }, chunks: userAccountTranslationChunksConfig },
    }),
    provideConfig(<I18nConfig>{
      i18n: { resources: { en: userProfileTranslationsEn, hi: userProfileTranslationsHi }, chunks: userProfileTranslationChunksConfig },
    }),
  ],
})
export class UserFeatureModule {}
