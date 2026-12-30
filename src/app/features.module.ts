import { NgModule } from '@angular/core';
import { cartBaseTranslationChunksConfig, cartBaseTranslationsEn, cartBaseTranslationsHi } from '@spartacus/cart/base/assets';
import { ADD_TO_CART_FEATURE, CART_BASE_FEATURE, CartBaseRootModule, MINI_CART_FEATURE } from '@spartacus/cart/base/root';
import { wishListTranslationChunksConfig, wishListTranslationsEn, wishListTranslationsHi } from '@spartacus/cart/wish-list/assets';
import { ADD_TO_WISHLIST_FEATURE, CART_WISH_LIST_FEATURE, WishListRootModule } from '@spartacus/cart/wish-list/root';
import { checkoutTranslationChunksConfig, checkoutTranslationsEn, checkoutTranslationsHi } from '@spartacus/checkout/base/assets';
import { CHECKOUT_FEATURE, CheckoutConfig, CheckoutRootModule } from '@spartacus/checkout/base/root';
import { orderTranslationChunksConfig, orderTranslationsEn, orderTranslationsHi } from '@spartacus/order/assets';
import { ORDER_FEATURE, OrderRootModule } from '@spartacus/order/root';
import { userAccountTranslationChunksConfig, userAccountTranslationsEn, userAccountTranslationsHi } from '@spartacus/user/account/assets';
import { USER_ACCOUNT_FEATURE, UserAccountRootModule } from '@spartacus/user/account/root';
import { userProfileTranslationChunksConfig, userProfileTranslationsEn, userProfileTranslationsHi } from '@spartacus/user/profile/assets';
import { USER_PROFILE_FEATURE, UserProfileRootModule } from '@spartacus/user/profile/root';
import {
  AnonymousConsentsModule,
  AuthModule,
  CmsConfig,
  CostCenterOccModule,
  ExternalRoutesModule,
  I18nConfig,
  ProductModule,
  ProductOccModule,
  provideConfig,
  provideFeatureToggles,
  UserModule,
  UserOccModule,
} from '@spartacus/core';
import {
  AnonymousConsentManagementBannerModule,
  AnonymousConsentsDialogModule,
  BannerModule,
  BreadcrumbModule,
  CategoryNavigationModule,
  CmsParagraphModule,
  ConsentManagementModule,
  FooterNavigationModule,
  HamburgerMenuModule,
  LinkModule,
  LoginRouteModule,
  LogoutModule,
  NavigationModule,
  PageTitleModule,
  PaymentMethodsModule,
  ProductCarouselModule,
  ProductDetailsPageModule,
  ProductFacetNavigationModule,
  ProductImagesModule,
  ProductIntroModule,
  ProductListModule,
  ProductListingPageModule,
  ProductReferencesModule,
  ProductSummaryModule,
  ProductTabsModule,
  ScrollToTopModule,
  SearchBoxModule,
  SiteContextSelectorModule,
  StockNotificationModule,
  TabParagraphContainerModule,
} from '@spartacus/storefront';
import { indianTexts } from './indian-texts';

/** What of Spartacus a grocery store needs. The big parts are loaded when a page first uses them. */
@NgModule({
  imports: [
    AuthModule.forRoot(),
    LogoutModule,
    LoginRouteModule,
    HamburgerMenuModule,
    SiteContextSelectorModule,
    LinkModule,
    BannerModule,
    CmsParagraphModule,
    TabParagraphContainerModule,
    CategoryNavigationModule,
    NavigationModule,
    FooterNavigationModule,
    BreadcrumbModule,
    ScrollToTopModule,
    PageTitleModule,
    UserModule,
    UserOccModule,
    PaymentMethodsModule,
    StockNotificationModule,
    ConsentManagementModule,
    AnonymousConsentsModule.forRoot(),
    AnonymousConsentsDialogModule,
    AnonymousConsentManagementBannerModule,
    ProductModule.forRoot(),
    ProductOccModule,
    ProductDetailsPageModule,
    ProductListingPageModule,
    ProductListModule,
    SearchBoxModule,
    ProductFacetNavigationModule,
    ProductTabsModule,
    ProductCarouselModule,
    ProductReferencesModule,
    ProductImagesModule,
    ProductSummaryModule,
    ProductIntroModule,
    CostCenterOccModule,
    ExternalRoutesModule.forRoot(),
    UserAccountRootModule,
    UserProfileRootModule,
    CartBaseRootModule,
    WishListRootModule,
    OrderRootModule,
    CheckoutRootModule,
  ],
  providers: [
    provideConfig(<CmsConfig>{
      featureModules: {
        [USER_ACCOUNT_FEATURE]: { module: () => import('@spartacus/user/account').then((m) => m.UserAccountModule) },
        [USER_PROFILE_FEATURE]: { module: () => import('@spartacus/user/profile').then((m) => m.UserProfileModule) },
        [CART_BASE_FEATURE]: { module: () => import('@spartacus/cart/base').then((m) => m.CartBaseModule) },
        [MINI_CART_FEATURE]: { module: () => import('@spartacus/cart/base/components/mini-cart').then((m) => m.MiniCartModule) },
        [ADD_TO_CART_FEATURE]: { module: () => import('@spartacus/cart/base/components/add-to-cart').then((m) => m.AddToCartModule) },
        [CART_WISH_LIST_FEATURE]: { module: () => import('@spartacus/cart/wish-list').then((m) => m.WishListModule) },
        [ADD_TO_WISHLIST_FEATURE]: { module: () => import('@spartacus/cart/wish-list/components/add-to-wishlist').then((m) => m.AddToWishListModule) },
        [ORDER_FEATURE]: { module: () => import('@spartacus/order').then((m) => m.OrderModule) },
        [CHECKOUT_FEATURE]: { module: () => import('@spartacus/checkout/base').then((m) => m.CheckoutModule) },
      },
    }),
    provideConfig(<I18nConfig>{ i18n: { resources: { en: userAccountTranslationsEn, hi: userAccountTranslationsHi }, chunks: userAccountTranslationChunksConfig } }),
    provideConfig(<I18nConfig>{ i18n: { resources: { en: userProfileTranslationsEn, hi: userProfileTranslationsHi }, chunks: userProfileTranslationChunksConfig } }),
    provideConfig(<I18nConfig>{ i18n: { resources: indianTexts } }),
    provideConfig(<I18nConfig>{ i18n: { resources: { en: cartBaseTranslationsEn, hi: cartBaseTranslationsHi }, chunks: cartBaseTranslationChunksConfig } }),
    provideConfig(<I18nConfig>{ i18n: { resources: { en: wishListTranslationsEn, hi: wishListTranslationsHi }, chunks: wishListTranslationChunksConfig } }),
    provideConfig(<I18nConfig>{ i18n: { resources: { en: orderTranslationsEn, hi: orderTranslationsHi }, chunks: orderTranslationChunksConfig } }),
    provideConfig(<I18nConfig>{ i18n: { resources: { en: checkoutTranslationsEn, hi: checkoutTranslationsHi }, chunks: checkoutTranslationChunksConfig } }),
    // Buying without an account. SAP Commerce allows it for each site; Spartacus shows it only with this.
    provideConfig(<CheckoutConfig>{ checkout: { guest: true } }),
    // With enableMediaPrefix, a server address without a path gets a second slash, and pictures are not found.
    provideFeatureToggles({ authorizationCodeFlowByDefault: true, asyncAuthConfigInitializer: true, oauthCallbackPage: true, enableMediaPrefix: false }),
  ],
})
export class FeaturesModule {}
