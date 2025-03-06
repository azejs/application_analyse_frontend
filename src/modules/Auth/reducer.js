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
  SUCCES_CHECK_CONNEXION,
  ECHEC_CHECK_CONNEXION,
  CHECK_TOKEN_EXPIRATION,
} from './constants';

const initialState = {
  role: localStorage.getItem('role') || null,
  token: localStorage.getItem('token') || null,
  tokenExpiration: localStorage.getItem('tokenExpiration') || null,
  isAuthenticated: !!localStorage.getItem('token'),
  loading: false,
  error: null,
};


export default function authReducer(state = initialState, action) {
  switch (action.type) {
    case DEMANDE_CONNEXION:
    case DEMANDE_INSCRIPTION:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case SUCCES_CONNEXION:
    case SUCCES_INSCRIPTION:
      return {
        ...state,
        role: action.payload.role,
        token: action.payload.token,
        tokenExpiration: action.payload.tokenExpiration, // Stocker l'heure d'expiration
        isAuthenticated: true,
        loading: false,
        error: null,
      };

    case ECHEC_CONNEXION:
    case ECHEC_INSCRIPTION:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case SUCCES_DECONNEXION:
      return {
        ...state,
        role: null,
        token: null,
        tokenExpiration: null,
        isAuthenticated: false,
        loading: false,
        error: null,
      };

    case ECHEC_DECONNEXION:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

      case CHECK_TOKEN_EXPIRATION:
        return {
          ...state,
          isAuthenticated: action.payload?.isAuthenticated ?? false, // ✅ Ajout d'un fallback pour éviter l'erreur
          tokenExpiration: action.payload?.tokenExpiration ?? null,
        };
      
    default:
      return state;
  }
}
