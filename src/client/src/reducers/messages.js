import Immutable, {List} from 'immutable';
import * as config from '../../../common/config';
const {messageTypes} = config;

const messages = (state = new List(), action) => {
  if (action.type === messageTypes.ROOM_STATE_UPDATE) {
    return new List(action.payload.messages);
  }
  return state;
};

export {
  messages
};
