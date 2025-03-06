import { all } from 'redux-saga/effects';
import authSaga from './Auth/saga'; // Correction : Importation par défaut

export default function* rootSaga() {
  yield all([
    authSaga(),
  ]);
}
