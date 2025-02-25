import { combineReducers } from 'redux';
import loginReducer from './Auth/reducers';


const rootReducer = combineReducers({
  login: loginReducer,
});

export default rootReducer;
