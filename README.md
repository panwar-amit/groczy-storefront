# Groczy storefront

The storefront of [Groczy](https://github.com/panwar-amit/easy-grocery), an Indian grocery store on SAP Commerce: composable storefront (Spartacus) 221121.21 on Angular 21, in English and Hindi. The app itself is small. Its pages come from SAP Commerce, its look, its GST statement, the product details, the delivery times, the substitutes, "buy again", the online payment, the shopping assistant and the login with Google from [libraries](https://github.com/panwar-amit/spartacus-libraries).

## Run it

1. Install the extensions of [easy-grocery](https://github.com/panwar-amit/easy-grocery) in SAP Commerce.
2. The packages `@spartacus/*` of this version come from SAP's own npm repository, for customers of SAP Commerce Cloud. Put your access into an `.npmrc`, as SAP's guide for the composable storefront says. Git ignores that file. **Never commit it.**
3. The libraries `groczy-theme-sap`, `groczy-banners-sap`, `groczy-gst-sap`, `groczy-pay-sap`, `groczy-details-sap`, `groczy-slots-sap`, `groczy-substitutes-sap`, `groczy-buy-again-sap`, `agentic-shopping-assistant-sap`, `easy-logins-sap` and `easy-google-login-sap` are not on npm yet, so `npm install` does not find them. Build them in their repository, which is still private, and install the folders that the build writes to `dist`.
4. The shop must know the storefront's address, `https://localhost:4200`. See [Settings in SAP Commerce](#settings-in-sap-commerce).
5. Then:

```bash
npm install
npm start
```

It runs on `https://localhost:4200` and makes a certificate for it. Your browser warns about it once. Open `https://localhost:9002` once too and accept the shop's certificate, or the pages stay empty.

Only one program can use the port. For another one: `npm start -- --port 4300`, and change the address in SAP Commerce too.

## The addresses of SAP Commerce

They are in two meta tags in `src/index.html`, and nowhere else:

```html
<meta name="occ-backend-base-url" content="https://localhost:9002">
<meta name="media-backend-base-url" content="https://localhost:9002">
```

The first is for all calls, the second for pictures. Write no slash at the end. The browser and the server that renders the pages read them.

**Without a new build:** change them in `dist/groczy-storefront/server/index.server.html` and restart the server. If you serve only the files in `browser`, without the server, change `browser/index.csr.html`.

**SAP Commerce Cloud** puts its own addresses there, if it finds its placeholders. Before you deploy to it, write `OCC_BACKEND_BASE_URL_VALUE` and `MEDIA_BACKEND_BASE_URL_VALUE` as the contents.

## Pages from the server (SSR)

```bash
npm run build:ssr
npm run serve:ssr
```

This serves the built storefront on `https://localhost:4200`, the address that the shop knows. Stop `npm start` first. The first run makes a certificate with `openssl`, in the folder `.certificates`. Git ignores that folder. **Never commit a key.**

The server calls SAP Commerce itself and must trust its certificate. The one of a local shop is signed by SAP's certificate for developers, which Node does not know. Copy it once from your installation; press Enter if it asks for a password:

```bash
keytool -exportcert -rfc -alias mykey -keystore <hybris>/bin/platform/resources/devcerts/ydevelopers.jks -file .certificates/shop-ca.crt
```

`npm run serve:ssr` gives this file to Node as `NODE_EXTRA_CA_CERTS`. For a certificate of your own, save the one that signed it under the same name. Do not use `NODE_TLS_REJECT_UNAUTHORIZED`: it switches the check off for everything.

To see that it works: `curl -k https://localhost:4200/en/` shows the products in the HTML.

**One certificate for both:** `npm start -- --ssl-cert .certificates/localhost.crt --ssl-key .certificates/localhost.key`.

## Settings in SAP Commerce

For `https://localhost:4200`, in `local.properties`:

```properties
website.groczy.http=https://localhost:4200
website.groczy.https=https://localhost:4200
# The card form of SAP's mock goes straight to SAP Commerce, which must allow it. The second line replaces SAP's default.
sop.post.url.groczy=https://localhost:9002/acceleratorservices/sop-mock/process
corsfilter.acceleratorservices.allowedOrigins=http://localhost:4200 https://localhost:4200
```

Restart, and install the extension `groczysignin` again: it keeps a copy of the address. Until then the pages work, but signing in and the card form do not. OCC allows `https://localhost:4200` from the start. For the login with Google, add `https://localhost:4200` to the authorised origins of your client ID.

## Tests

```bash
npm test -- --watch=false --browsers=ChromeHeadless
npm run test:server
```

The first tests the app in Chrome. Lines with `EmptyError` are Spartacus starting without a shop, not failures. The second tests the certificates and the HTTPS server, and needs Node 22.18 or newer.

## Where to change what

| What | Where |
|---|---|
| Pages, menus, texts | SmartEdit, or the extension `groczycontent` |
| Colours and layout | the library `groczy-theme-sap` |
| Addresses of SAP Commerce | `src/index.html` |
| Languages, sign-in | `src/app/spartacus/spartacus-configuration.module.ts` |
| What Groczy adds to Spartacus | `src/app/groczy/groczy.module.ts` |
| Parts of Spartacus | `src/app/spartacus/spartacus-features.module.ts` and `features` |
| The login with Google | a client ID in SAP Commerce, see the extension `groczysignin`. Without one there is no button |
| What the assistant suggests as first questions | `src/app/groczy/assistant-texts.ts` |
| Words of Spartacus, such as "PIN code" | `src/app/groczy/indian-texts.ts` |

## Put it on a server

The project has the structure of SAP's composable storefront, so its guides apply. `npm run build:ssr` writes to `dist/groczy-storefront`, and `npm run serve:ssr:groczy-storefront` starts it. These variables set it up:

| Variable | Meaning |
|---|---|
| `NG_ALLOWED_HOSTS` | **Needed.** The host names of your storefront, with commas between them, such as `groczy.example`. For other hosts there is an error and no page. Without the variable, only `localhost` works |
| `PORT` | 4000 if it is not set |
| `SSL_CERT`, `SSL_KEY` | Files with a certificate and its key, for HTTPS. Without both it is HTTP, for a server behind something that ends HTTPS, as in SAP Commerce Cloud |
| `SSR_ALLOWED_ORIGINS` | Optional: the full addresses that may ask, such as `https://groczy.example` |
| `NODE_EXTRA_CA_CERTS` | Only if SAP Commerce has a certificate that Node does not know |

Tell SAP Commerce the storefront's address: see the extension [groczystorefront](https://github.com/panwar-amit/easy-grocery/blob/main/groczystorefront/README.md). Allow it for OCC too, in `corsfilter.commercewebservices.allowedOrigins`.

> **A sample shop.** The card form is SAP's mock: no money moves, and never type a real card number into it. Paytm and Google Pay (UPI) appear when SAP Commerce has a Paytm account, see the extension `groczypaytm`.

## Licence

Apache 2.0
