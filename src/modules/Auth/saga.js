import { call, put, takeLatest } from 'redux-saga/effects';
import { push } from 'connected-react-router';
import notification from '../../components/notification/index';
import {
  DEMANDE_CONNEXION,
  DEMANDE_INSCRIPTION,
  DEMANDE_DECONNEXION,
  ECHEC_CONNEXION,
  ECHEC_INSCRIPTION,
  ECHEC_DECONNEXION,
  CHECK_TOKEN_EXPIRATION,
} from './constants';
import { post } from '../../settings/api';
import {
  succesConnexion,
  echecConnexion,
  succesInscription,
  echecInscription,
  succesDeconnexion,
  echecDeconnexion,
} from './actions';

// Gestion de la connexion
function* handleLogin({ payload }) {
  try {
    const { email, password } = payload;
    const response = yield call(post, '/api/auth/login', { email, password });
    if (response) {
      const expirationTime = new Date().getTime() + 50 * 60 * 1000; // 50 minutes
      localStorage.setItem('token', response.token);
      localStorage.setItem('role', response.role);
      localStorage.setItem('tokenExpiration', expirationTime);
      yield put(succesConnexion(response.role, response.token, expirationTime));
      yield put(push('/dashboard'));
    } else {
      yield put(echecConnexion('Aucun token reçu lors de la connexion.'));
    }
  } catch (error) {
    yield put(echecConnexion(error.response?.message || 'Connexion échouée.'));
  }
}

// Gestion de l'inscription
function* handleSignup({ payload }) {
  try {
    const response = yield call(post, '/api/auth/signup', payload);
    if (response && response.token) {
      const expirationTime = new Date().getTime() + 50 * 60 * 1000; // 50 minutes
      localStorage.setItem('token', response.token);
      localStorage.setItem('role', response.role);
      localStorage.setItem('tokenExpiration', expirationTime);
      yield put(
        succesInscription(response.role, response.token, expirationTime),
      );
      yield put(push('/login'));
    }
    // else {
    //   yield put(echecInscription('Aucun token reçu lors de l’inscription.'));
    // }
  } catch (error) {
    yield put(
      echecInscription(error.response?.message || 'Inscription échouée.'),
    );
  }
}

// Gestion de la déconnexion
function* handleLogout() {
  try {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('tokenExpiration');
    yield put(succesDeconnexion());
    yield put(push('/login'));
  } catch (error) {
    yield put(echecDeconnexion('Déconnexion échouée.'));
  }
}

// Gestion de la vérification de l'expiration du token
// Gestion de l'expiration du token

function* checkTokenExpiration() {
  const tokenExpiration = localStorage.getItem('tokenExpiration');
  if (tokenExpiration && new Date().getTime() > tokenExpiration) {
    localStorage.clear();
    yield put({
      type: CHECK_TOKEN_EXPIRATION,
      payload: { isAuthenticated: false, tokenExpiration: null }, // ✅ Ajout d'un payload valide
    });
    yield put(push('/login'));
    notification('error', 'Votre session a expiré. Veuillez vous reconnecter.');
  }
}



// Watcher Sagas
export default function* authSaga() {
  yield takeLatest(DEMANDE_CONNEXION, handleLogin);
  yield takeLatest(DEMANDE_INSCRIPTION, handleSignup);
  yield takeLatest(DEMANDE_DECONNEXION, handleLogout);
  yield takeLatest(CHECK_TOKEN_EXPIRATION, checkTokenExpiration);
}
