import { TranslationResources } from '@spartacus/core';

/** Spartacus speaks of American zip codes and phone numbers. These words replace them. */
export const indianTexts: TranslationResources = {
  en: {
    address: {
      addressForm: {
        zipCode: { label: 'PIN code', placeholder: '6 digits' },
        phoneNumber: { placeholder: '10 digits' },
        cellphone: { placeholder: '10 digits' },
      },
    },
  },
  hi: {
    address: {
      addressForm: {
        zipCode: { label: 'पिन कोड', placeholder: '6 अंक' },
        phoneNumber: { placeholder: '10 अंक' },
        cellphone: { placeholder: '10 अंक' },
      },
    },
  },
};
