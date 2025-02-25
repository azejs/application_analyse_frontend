import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import rootReducer from './root-reducer'; // Import du reducer racine
import rootSaga from './root-saga'; // Import de la saga racine

// Création du middleware Saga
const sagaMiddleware = createSagaMiddleware();

// Configuration du store Redux
const store = configureStore({
  reducer: rootReducer, // Utilisation du reducer racine
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // Désactive la vérification de sérialisation pour les actions non-sérialisables (utile pour les sagas)
      serializableCheck: false,
      // Désactive la vérification immuable pour les performances (optionnel)
      immutableCheck: false,
    }).concat(sagaMiddleware), // Ajoute le middleware Saga
  devTools: process.env.NODE_ENV !== 'production', // Active les Redux DevTools en mode développement
});

// Démarre la saga racine
sagaMiddleware.run(rootSaga);

// Exportation du store
export default store;