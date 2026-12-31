import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

/**
 * Spartacus reads the consents of anonymous visitors on each page, also when a customer is signed in, and sends the
 * customer's token along. SAP Commerce answers 403, and the customer reads "You are not authorized". These consents are
 * public, so the request goes without the token. The interceptor must come after those of Spartacus, which add it.
 */
@Injectable()
export class AnonymousConsentsInterceptor implements HttpInterceptor {
  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const isPublic = /\/users\/anonymous\/consenttemplates(\?|$)/.test(request.url);
    return next.handle(isPublic ? request.clone({ headers: request.headers.delete('Authorization') }) : request);
  }
}
