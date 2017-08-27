import io from 'socket.io-client';
import {messageTypes, uri} from '../../../common/config';
const socket = io(uri);

const init = (store) => {
  // add listeners to socket messages so we can re-dispatch them as actions
  Object.keys(messageTypes)
    .forEach((type) => {
      return socket.on(type, (payload) => {
        return store.dispatch({type, payload});
      });
    });
};

const emit = (type, payload) => socket.emit(type, payload);

export {
  init,
  emit
};
