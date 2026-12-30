# Groczy storefront

The storefront of [Groczy](https://github.com/panwar-amit/easy-grocery), an Indian grocery store on SAP Commerce: composable storefront (Spartacus) 221121.21 on Angular 21, in English and Hindi. The app itself is small. Its pages come from SAP Commerce, its look, its GST statement, the product details, the delivery times, the substitutes, "buy again", the online payment, the shopping assistant and the login with Google from [libraries](https://github.com/panwar-amit/spartacus-libraries).

## Run it

1. Install the extensions of [easy-grocery](https://github.com/panwar-amit/easy-grocery) in SAP Commerce.
2. The packages `@spartacus/*` of this version come from SAP's own npm repository, for customers of SAP Commerce Cloud. Put your access into an `.npmrc`, as SAP's guide for the composable storefront says. Git ignores that file. **Never commit it.**
3. The libraries `groczy-theme-sap`, `groczy-banners-sap`, `groczy-gst-sap`, `groczy-pay-sap`, `groczy-details-sap`, `groczy-slots-sap`, `groczy-substitutes-sap`, `groczy-buy-again-sap`, `agentic-shopping-assistant-sap`, `easy-logins-sap` and `easy-google-login-sap` are not on npm yet, so `npm install` does not find them. Build them in their repository, which is still private, and install the folders that the build writes to `dist`.
4. Then:

```bash
npm install
npm start
```

It runs on `http://localhost:4300` and passes requests on to SAP Commerce on `https://localhost:9002` (`proxy.conf.json`).

## Where to change what

| What | Where |
|---|---|
| Pages, menus, texts | SmartEdit, or the extension `groczycontent` |
| Colours and layout | the library `groczy-theme-sap` |
| Languages, sign-in | `src/app/configuration.module.ts` |
| Parts of Spartacus | `src/app/features.module.ts` |
| The login with Google | a client ID in SAP Commerce, see the extension `groczysignin`. Without one there is no button |
| What the assistant suggests as first questions | `src/app/assistant-texts.ts` |
| Words of Spartacus, such as "PIN code" | `src/app/indian-texts.ts` |

## Put it on a server

`npm run build` writes the files to `dist`. Serve them over HTTPS, and let the same server pass these paths on to SAP Commerce. The browser then talks to one address only.

| Path | Header `Origin` to SAP Commerce |
|---|---|
| `/occ`, `/acceleratorservices` | the address of SAP Commerce, or allow your storefront in its CORS settings |
| `/authorizationserver` | the address of the storefront, unchanged. Redirects must come back to the storefront too |
| `/medias` | any |

Tell SAP Commerce the address: see the extension `groczystorefront`. If SAP Commerce has an address of its own for browsers, put it into the meta tag `groczy-backend` in `src/index.html` instead.

> **A sample shop.** The card form is SAP's mock: no money moves, and never type a real card number into it. Paytm and Google Pay (UPI) appear when SAP Commerce has a Paytm account, see the extension `groczypaytm`.

## Licence

Apache 2.0
