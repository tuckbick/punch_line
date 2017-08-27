const port = 8080;
const host = '0.0.0.0';

// makes an object of the form {userJoined: 'userJoined'}
const messageTypes = [
  'ROOM_STATE_UPDATE',
  'USER_CONNECTED',
  'USER_DISCONNECTED',
  'USER_CHANGED_NICK',
  'MESSAGE_SEND'
  // 'userJoined',
  // 'userLeft',
  // 'joinRequested',
  // 'usersRequested',
  // 'userStartedTyping',
  // 'userStoppedTyping',
  // 'messageAdded',
  // 'userRefreshed',
  // 'USER_JOINED_ROOM',
  // 'JOIN_REQUESTED'
].reduce((accum, msg) => {
  accum[msg] = msg;
  return accum;
}, {});

module.exports = {
  port,
  host,
  messageTypes,
  uri: `http://${host}:${port}`
};
