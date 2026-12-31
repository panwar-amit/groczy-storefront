import { HTTP_INTERCEPTORS, HttpClient, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AnonymousConsentsInterceptor } from './anonymous-consents.interceptor';

describe('AnonymousConsentsInterceptor', () => {
  const headers = { Authorization: 'Bearer token' };

  beforeEach(() =>
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
        { provide: HTTP_INTERCEPTORS, useClass: AnonymousConsentsInterceptor, multi: true },
      ],
    }),
  );

  function sent(url: string): boolean {
    TestBed.inject(HttpClient).get(url, { headers }).subscribe();
    return TestBed.inject(HttpTestingController).expectOne(url).request.headers.has('Authorization');
  }

  it('asks for the public consents without the token', () => {
    expect(sent('https://shop/occ/v2/groczy/users/anonymous/consenttemplates?lang=en')).toBeFalse();
  });

  it('keeps the token for everything else', () => {
    expect(sent('https://shop/occ/v2/groczy/users/current/consenttemplates')).toBeTrue();
    expect(sent('https://shop/occ/v2/groczy/users/anonymous/carts')).toBeTrue();
  });
});
