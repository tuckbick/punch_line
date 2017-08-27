import {combineReducers} from 'redux-immutable';
import {messages} from './messages';
import {users} from './users';
import {currentUser} from './currentUser';

export default combineReducers({
    messages,
    users,
    currentUser
});
