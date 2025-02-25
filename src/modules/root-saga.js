import { all } from 'redux-saga/effects';
import { authSagas } from './Auth/saga'; // Importez la fonction authSagas correctement

export default function* rootSaga() {
  yield all([
    authSagas(),
  ]);
}
