import Immutable, {List, Map} from 'immutable';
import * as config from '../../../common/config';
const {messageTypes} = config;

const messages = (state = new List(), action) => {
    if (action.type === messageTypes.ROOM_STATE_UPDATE) {
        return new Immutable.fromJS(action.payload.messages);
    }

    if (action.type === messageTypes.MESSAGE_SEND) {
        return state.push(new Map(action.payload));
    }

    return state;
};

export {
    messages
};
