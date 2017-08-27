import Immutable, {List, Map} from 'immutable';
import * as config from '../../../common/config';
const {messageTypes} = config;

const mapping = {
    [messageTypes.ROOM_STATE_UPDATE]: (state, action) => Immutable.fromJS(action.payload.users),
    [messageTypes.USER_CONNECTED]: (state, action) => state.push(Immutable.fromJS(action.payload)).sort((user0, user1) => user0.get('nick').localeCompare(user1.get('nick'))),
    [messageTypes.USER_DISCONNECTED]: (state, action) => state.filter((user) => user.get('id') !== action.payload.id),
    [messageTypes.USER_CHANGED_NICK]: (state, action) => {
        const payload = action.payload;

        return state.update(
            state.findIndex((user) => {
                return user.get('id') === payload.id;
            }), (user) => {
                return user.set('nick', payload.nick);
            }
        );
    }
};

const users = (state = new List(), action) => {
    const handler = mapping[action.type];
    if (handler) {
        var state = handler(state, action);
        return state;
    }

    return state;
};

export {
    users
};
