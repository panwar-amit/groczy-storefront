import { TranslationResources } from '@spartacus/core';

/** What a grocery store's customers ask first. The other texts come from the library. */
export const assistantTexts: TranslationResources = {
  en: {
    shoppingAssistant: {
      shoppingAssistant: { starters: { find: 'I need rice and dal for the week', present: 'What do I need for a masala chai?' } },
    },
  },
  hi: {
    shoppingAssistant: {
      shoppingAssistant: { starters: { find: 'मुझे हफ़्ते भर का चावल और दाल चाहिए', present: 'मसाला चाय के लिए क्या-क्या चाहिए?' } },
    },
  },
};
