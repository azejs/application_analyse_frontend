import { call, put, takeLatest } from 'redux-saga/effects';
import { LOGIN_REQUEST, LOGOUT, REGISTER_REQUEST } from './constants';
import { loginSuccess, loginFailure, registerSuccess, registerFailure } from './actions';
import { post } from '../../settings/api';

function* loginUser(action) {
  try {
    const response = yield call(post, '/login', action.payload);
    if (response && response.token) {
      yield put(loginSuccess(response.token));
      localStorage.setItem('token', response.token);
    } else {
      throw new Error('Token not found in response');
    }
  } catch (error) {
    yield put(loginFailure(error.message));
  }
}

function* logoutUser() {
  try {
    const response = yield call(post, '/logout');
    if (response && response.status === 200) {
      localStorage.removeItem('token');
      console.log('Déconnexion réussie');
    }
  } catch (error) {
    yield put(loginFailure(error.message));
  }
}

function* registerUser(action) {
  try {
    const response = yield call(post, '/register', action.payload);
    if (response && response.token) {
      yield put(registerSuccess());
    } else {
      throw new Error('Registration failed');
    }
  } catch (error) {
    yield put(registerFailure(error.message));
  }
}

export function* authSagas() {
  yield takeLatest(LOGIN_REQUEST, loginUser);
  yield takeLatest(LOGOUT, logoutUser);
  yield takeLatest(REGISTER_REQUEST, registerUser);
}
