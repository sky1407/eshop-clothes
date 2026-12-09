import { combineReducers, configureStore } from "@reduxjs/toolkit";
import {
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
  persistReducer,
  persistStore,
} from "redux-persist";
import createSagaMiddleware from "redux-saga";

import { cartReducer } from "./cart/cart.slice";
import { categoriesReducer } from "./categories/category.slice";
import { rootSaga } from "./root-saga";
import { localStorageAdapter } from "../utils/storage/local-storage";
import { userReducer } from "./user/user.slice";

const cartPersistConfig = {
  key: "cart",
  storage: localStorageAdapter,
  whitelist: ["cartItems"],
};

export const rootReducer = combineReducers({
  user: userReducer,
  categories: categoriesReducer,
  cart: persistReducer(cartPersistConfig, cartReducer),
});

export type RootState = ReturnType<typeof rootReducer>;

export const setupStore = (preloadedState?: Partial<RootState>) => {
  const sagaMiddleware = createSagaMiddleware();

  const store = configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        thunk: false,
        serializableCheck: {
          ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
      }).concat(sagaMiddleware),
  });

  sagaMiddleware.run(rootSaga);

  return store;
};

export const store = setupStore();
export const persistor = persistStore(store);

export type AppStore = ReturnType<typeof setupStore>;
export type AppDispatch = AppStore["dispatch"];
