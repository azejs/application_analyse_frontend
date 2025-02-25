import {
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  LOGOUT,
  REGISTER_SUCCESS,
  REGISTER_FAILURE,
} from './constants';
//localStorage.getItem('token')=true,
const initialState = {
  isLoggedIn: true,
  user: null,
  loginError: null,
  isRegistered: false,
  registerError: null,
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOGIN_SUCCESS:
      return {
        ...state,
        isLoggedIn: true,
        user: action.payload,
        loginError: null,
      };
    case LOGIN_FAILURE:
      return {
        ...state,
        isLoggedIn: false,
        user: null,
        loginError: action.payload,
      };
    case LOGOUT:
      return {
        ...state,
        isLoggedIn: false,
        user: null,
        loginError: null,
      };
    case REGISTER_SUCCESS:
      return {
        ...state,
        isRegistered: true,
        registerError: null,
      };
    case REGISTER_FAILURE:
      return {
        ...state,
        isRegistered: false,
        registerError: action.payload,
      };
    default:
      return state;
  }
};

export default authReducer;
