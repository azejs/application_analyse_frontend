import {
  DEMANDE_CONNEXION,
  SUCCES_CONNEXION,
  ECHEC_CONNEXION,
  DEMANDE_INSCRIPTION,
  SUCCES_INSCRIPTION,
  ECHEC_INSCRIPTION,
  DEMANDE_DECONNEXION,
  SUCCES_DECONNEXION,
  ECHEC_DECONNEXION,
  DEMANDE_CHECK_CONNEXION,
  SUCCES_CHECK_CONNEXION,
  ECHEC_CHECK_CONNEXION,
  CHECK_TOKEN_EXPIRATION, // Ajout de CHECK_TOKEN_EXPIRATION
} from './constants';

// Action creators pour la connexion
export const demandeConnexion = ({ email, password }) => ({
  type: DEMANDE_CONNEXION,
  payload: { email, password },
});

export const succesConnexion = (role, token, expirationTime) => {
  localStorage.setItem('role', role);
  localStorage.setItem('token', token);
  localStorage.setItem('tokenExpiration', expirationTime);
  return {
    type: SUCCES_CONNEXION,
    payload: { role, token, tokenExpiration: expirationTime },
  };
};

export const echecConnexion = (error) => {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
  localStorage.removeItem('tokenExpiration');
  return {
    type: ECHEC_CONNEXION,
    payload: error,
  };
};

// Action creators pour l'inscription
export const demandeInscription = (userData) => ({
  type: DEMANDE_INSCRIPTION,
  payload: userData,
});

export const succesInscription = (role, token, expirationTime) => {
  localStorage.setItem('role', role);
  localStorage.setItem('token', token);
  localStorage.setItem('tokenExpiration', expirationTime);
  return {
    type: SUCCES_INSCRIPTION,
    payload: { role, token, tokenExpiration: expirationTime },
  };
};

export const echecInscription = (error) => ({
  type: ECHEC_INSCRIPTION,
  payload: error,
});

// Action creators pour la vérification de la connexion
export const demandeChek = () => ({
  type: DEMANDE_CHECK_CONNEXION,
});

export const succeschekConnexion = (check) => ({
  type: SUCCES_CHECK_CONNEXION,
  payload: { ischeck: check },
});

export const echecCheckConnexion = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
  localStorage.removeItem('tokenExpiration');
  return {
    type: ECHEC_CHECK_CONNEXION,
  };
};

// Action creators pour la déconnexion
export const demandeDeconnexion = () => ({
  type: DEMANDE_DECONNEXION,
});

export const succesDeconnexion = () => {
  localStorage.removeItem('role');
  localStorage.removeItem('token');
  localStorage.removeItem('tokenExpiration');
  return {
    type: SUCCES_DECONNEXION,
  };
};

export const echecDeconnexion = (error) => ({
  type: ECHEC_DECONNEXION,
  payload: error,
});

// Action creator pour la vérification de l'expiration du token
export const checkTokenExpiration = () => ({
  type: CHECK_TOKEN_EXPIRATION,
});
