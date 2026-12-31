import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Meta } from '@angular/platform-browser';
import { I18nConfig, OccConfig, OccEndpointsService } from '@spartacus/core';
import { MediaService } from '@spartacus/storefront';
import { AppModule } from './app.module';

describe('AppModule', () => {
  const names = ['occ-backend-base-url', 'media-backend-base-url'];

  /** Starts the app's configuration with these meta tags, as index.html has them. */
  function start(occ: string, media: string): void {
    TestBed.configureTestingModule({
      imports: [AppModule],
      providers: [provideHttpClient(withInterceptorsFromDi()), provideHttpClientTesting()],
    });
    document.head.append(
      ...[occ, media].map((content, index) => Object.assign(document.createElement('meta'), { name: names[index], content })),
    );
  }

  afterEach(() => names.forEach((name) => TestBed.inject(Meta).removeTag(`name="${name}"`)));

  it('takes the addresses of SAP Commerce from the meta tags', () => {
    start('https://occ.example.com', 'https://media.example.com');
    expect(TestBed.inject(OccEndpointsService).buildUrl('cart', { urlParams: { userId: 'anonymous', cartId: '1' } })).toMatch(
      /^https:\/\/occ\.example\.com\/occ\/v2\/groczy\//,
    );
    // One slash between the address and the path, or pictures are not found.
    expect(TestBed.inject(MediaService).getMedia({ url: '/medias/rice.png' })?.src).toBe('https://media.example.com/medias/rice.png');
  });

  it('has no address of its own that hides a missing one', () => {
    start('OCC_BACKEND_BASE_URL_VALUE', 'MEDIA_BACKEND_BASE_URL_VALUE');
    const { backend } = TestBed.inject(OccConfig);
    expect(backend?.occ?.baseUrl).toBeFalsy();
    expect(backend?.media?.baseUrl).toBeFalsy();
  });

  it('says PIN code, not zip code', () => {
    start('https://occ.example.com', 'https://media.example.com');
    const resources = TestBed.inject(I18nConfig).i18n?.resources as any;
    expect(resources.en.address.addressForm.zipCode.label).toBe('PIN code');
    expect(resources.hi.address.addressForm.zipCode.label).toBe('पिन कोड');
  });
});
