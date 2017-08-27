const port = 8080;
const host = '0.0.0.0';

// makes an object of the form {userJoined: 'userJoined'}
const messageTypes = [
  'ROOM_STATE_UPDATE',
  'JOINED',
  'ADD_MESSAGE',
  'MESSAGE_ADDED'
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
