import Immutable, {Map} from 'immutable';
import * as actionTypes from '../actions/actionTypes';
import * as config from '../../../common/config';
const {messageTypes} = config;

const currentUser = (state = new Map(), action) => {
    const payload = action.payload;

    if (action.type === messageTypes.ROOM_STATE_UPDATE) {
        return new Map(payload.currentUser);
    }

    if (action.type === messageTypes.USER_CHANGED_NICK
        && payload.id === state.get('id')) {
        return new Map(payload);
    }

    return state;
};

export {
    currentUser
};
