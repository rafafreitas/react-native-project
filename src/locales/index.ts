import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import PTActions from './pt/actions.json';
import PTFeedbacks from './pt/feedbacks.json';
import PTFields from './pt/fields.json';
import PTValidations from './pt/validations.json';
import PTWelcome from './pt/welcome.json';
import PTAuth from './pt/auth.json';
import PTHome from './pt/home.json';
import PTLanguageModal from './pt/languageModal.json';

import ENActions from './en/actions.json';
import ENFeedbacks from './en/feedbacks.json';
import ENFields from './en/fields.json';
import ENValidations from './en/validations.json';
import ENWelcome from './en/welcome.json';
import ENAuth from './en/auth.json';
import ENHome from './en/home.json';
import ENLanguageModal from './en/languageModal.json';

import ESActions from './es/actions.json';
import ESFeedbacks from './es/feedbacks.json';
import ESFields from './es/fields.json';
import ESValidations from './es/validations.json';
import ESWelcome from './es/welcome.json';
import ESAuth from './es/auth.json';
import ESHome from './es/home.json';
import ESLanguageModal from './es/languageModal.json';

const PTDefault = {
  ...PTActions,
  ...PTFeedbacks,
  ...PTFields,
  ...PTValidations,
  ...PTLanguageModal,
};

const ENDefault = {
  ...ENActions,
  ...ENFeedbacks,
  ...ENFields,
  ...ENValidations,
  ...ENLanguageModal,
};

const ESDefault = {
  ...ESActions,
  ...ESFeedbacks,
  ...ESFields,
  ...ESValidations,
  ...ESLanguageModal,
};

const resources = {
  pt: {
    welcome: { ...PTWelcome, ...PTDefault },
    auth: { ...PTAuth, ...PTDefault },
    home: { ...PTHome, ...PTDefault },
    default: { ...PTDefault },
  },
  en: {
    welcome: { ...ENWelcome, ...ENDefault },
    auth: { ...ENAuth, ...ENDefault },
    home: { ...ENHome, ...ENDefault },
    default: { ...ENDefault },
  },
  es: {
    welcome: { ...ESWelcome, ...ESDefault },
    auth: { ...ESAuth, ...ESDefault },
    home: { ...ESHome, ...ESDefault },
    default: { ...ESDefault },
  },
};

i18n.use(initReactI18next).init({
  compatibilityJSON: 'v4',
  debug: false,
  resources,
  lng: 'pt',
  fallbackLng: ['en', 'pt'],
  keySeparator: '.',
  nsSeparator: '.',
  ns: ['translations'],
  defaultNS: 'translations',
  interpolation: {
    escapeValue: false,
  },
  react: {
    useSuspense: true,
  },
});

export default i18n;
