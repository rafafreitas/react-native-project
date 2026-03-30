jest.mock('react-i18next', () => {
  const actual = jest.requireActual('react-i18next');
  return {
    ...actual,
    useTranslation: () => ({
      t: (key) => key,
      i18n: {
        language: 'pt',
        changeLanguage: jest.fn(() => Promise.resolve()),
      },
    }),
  };
});

jest.mock('reactotron-react-native', () => {
  const TronInstance = {
    createEnhancer: () => next => (reducer, initialState) =>
      next(reducer, initialState),
    display: jest.fn(),
  };
  const chain = {
    setAsyncStorageHandler: jest.fn(() => chain),
    useReactNative: jest.fn(() => chain),
    use: jest.fn(() => chain),
    connect: jest.fn(() => TronInstance),
  };
  return {
    __esModule: true,
    default: {
      configure: jest.fn(() => chain),
    },
  };
});

jest.mock('react-native-gesture-handler', () => {
  const View = require('react-native').View;
  return {
    GestureHandlerRootView: View,
    PanGestureHandler: View,
    State: {},
  };
});

jest.mock('@react-native-async-storage/async-storage', () => {
  let store = {};
  return {
    setItem: jest.fn((k, v) => {
      store[k] = v;
      return Promise.resolve();
    }),
    getItem: jest.fn(k => Promise.resolve(store[k] ?? null)),
    removeItem: jest.fn(k => {
      delete store[k];
      return Promise.resolve();
    }),
    clear: jest.fn(() => {
      store = {};
      return Promise.resolve();
    }),
    getAllKeys: jest.fn(() => Promise.resolve(Object.keys(store))),
    multiGet: jest.fn(keys =>
      Promise.resolve(keys.map(k => [k, store[k] ?? null])),
    ),
    multiSet: jest.fn(pairs => {
      pairs.forEach(([k, v]) => {
        store[k] = v;
      });
      return Promise.resolve();
    }),
  };
});
