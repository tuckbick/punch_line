const uuid = require('uuid/v4');
const {messageTypes} = require('../../common/config');

module.exports = class ClubHouse {
    constructor(io) {
        this.io = io;
        this.disconnectedUsers = {};
        this.users = {};
        this.messages = [];

        io.on('connection', (socket) => this.onConnection(socket));
    }

    getState(user) {
        return {
            currentUser: user,
            users: Object.values(this.users),
            messages: this.messages
        };
    }

    onConnection(socket) {
        let user = socket.user;
        if (user) {
            user = this.handleReconnect(socket, user);
        } else {
            user = this.getNewUser();
        }

        this.users[socket.id] = user;
        socket.user = user;
        socket.request.session.user = user;
        socket.request.session.save();

        socket.on('disconnect', this.onDisconnect.bind(this, socket, user));

        socket.on(messageTypes.USER_CHANGED_NICK, (nick) => {
            user.nick = nick;
            this.io.emit(messageTypes.USER_CHANGED_NICK, user);
        });

        socket.on(messageTypes.MESSAGE_SEND, (body) => {
            const message = this.getNewMessage(user, body);
            this.messages.push(message);
            this.io.emit(messageTypes.MESSAGE_SEND, message);
        });

        socket.emit(messageTypes.ROOM_STATE_UPDATE, this.getState(user));

        socket.broadcast.emit(messageTypes.USER_CONNECTED, user);
    }

    getNewUser() {
        return {
            id: uuid(),
            nick: `Nancy ${Math.round(Math.random()*100)}`
        };
    }

    getNewMessage(user, body) {
        return {
            id: uuid(),
            time: new Date(Date.now() - (Math.random()*10000)),
            user: user.id,
            body
        };
    }

    onDisconnect(socket, user) {
        this.disconnectedUsers[user.id] = setTimeout(() => {
            delete this.disconnectedUsers[user.id];
            socket.broadcast.emit(messageTypes.USER_DISCONNECTED, user);
        }, 2000);
    }

    onReconnect(socket, user) {
        const timeoutId = this.disconnectedUsers[user.id];

        if (timeoutId) {
            clearTimeout(timeoutId);
        }
    }
};


// const uuid = require('node-uuid');
// const config = require('../../common/config');
// const logger = require('./../logger');
// const Room = require('./room');
// // const Session = require('./session');
// const User = require('./user');
// const {messageTypes} = config;

// function sendChatMessage (io, user, message) {
//     return io.sockets.emit(messageTypes.messageAdded, {
//         id: uuid.v4(),
//         createdAt: Date.now(),
//         message,
//         user
//     });
// }

// function sendSystemMessage (io, message) {
//     return io.sockets.emit(messageTypes.messageAdded, {
//         id: uuid.v4(),
//         createdAt: Date.now(),
//         message
//     });
// }

// function onUsersRequested (io, socket, data) {
//     const event = messageTypes.usersRequested;
//     logger.info({event});
//     const sockets = io.sockets.sockets || {};

//     // only pull back sockets for joined users
//     const users = Object.keys(sockets || {})
//         .filter((key) => sockets[key].user)
//         .map((key) => sockets[key].user);

//     return socket.emit(event, users);
// }

// function onMessageAdded (io, socket, data) {
//     const event = messageTypes.messageAdded;
//     const user = socket.user;

//     logger.info({data, event, user});
//     return sendChatMessage(io, user, data.message);
// }

// function onTypingStarted (io, socket, data) {
//     const event = messageTypes.userStartedTyping;
//     const user = socket.user;

//     logger.info({event, user});
//     return socket.broadcast.emit(event, {userId: user.id});
// }

// function onTypingStopped (io, socket, data) {
//     const event = messageTypes.userStoppedTyping;
//     const user = socket.user;

//     logger.info({event, user});
//     return socket.broadcast.emit(event, {userId: user.id});
// }

// // userId -> timerId, for clearing pending userLeft messages on refresh (which is a quick disconnect / reconnect)
// const disconnectedUsers = {};

// function onDisconnect (io, socket) {
//     const user = socket.user;
//     if (!user) {
//         return;
//     }

//     // this disconnect might be a refresh, give it a moment to make sure the user isn't coming back
//     disconnectedUsers[user.id] = setTimeout(() => {
//         delete disconnectedUsers[user.id];
//         logger.info({event: messageTypes.userLeft, user});
//         io.sockets.emit(messageTypes.userLeft, {userId: user.id});
//         return sendSystemMessage(io, `${user.name} left`);
//     }, 2000);
// }

// function handleReconnect (io, socket, user) {
//     const timeoutId = disconnectedUsers[user.id];

//     if (timeoutId) {
//         clearTimeout(timeoutId);
//         logger.info({user}, 'User refreshed');
//         return socket.emit(messageTypes.joinRequested, user);
//     }

//     addUser(io, socket, user);
// }

// module.exports = class Game {
//     constructor(io) {
//         this.io = io;

//         // userId -> timerId, for clearing pending userLeft messages on refresh (which is a quick disconnect / reconnect)
//         this.users = {};
//         this.disconnectedUsers = {};

//         io.on('connection', (socket) => this.addListenersToSocket(socket));
//     }

//     addListenersToSocket(socket) {
//         let user = socket.user;
//         if (user) {
//             user = this.handleReconnect(socket, user);
//         }

//         if (!user) {
//             user = new User(socket);
//             this.users[user.id] = user;
//         }

//         console.log(user.id);

//         // user.setRoom(this.lobby);

//         socket.on('disconnect', () => this.onDisconnect(socket));
//     }

//     onDisconnect(socket) {
//         const user = socket.user;
//         if (!user) {
//             return;
//         }

//         // this disconnect might be a refresh, give it a moment to make sure the user isn't coming back
//         this.disconnectedUsers[user.id] = setTimeout(() => {
//             delete this.disconnectedUsers[user.id];
//             delete this.users[user.id];
//             logger.info({event: messageTypes.userLeft, user: user.toLog()});
//             this.io.sockets.emit(messageTypes.userLeft, {userId: user.id});
//             return sendSystemMessage(this.io, `${user.name} left`);
//         }, 2000);
//     }

//     handleReconnect(socket, user) {
//         const timeoutId = this.disconnectedUsers[user.id];

//         if (timeoutId) {
//             clearTimeout(timeoutId);
//             logger.info({user: user.toLog()}, 'User refreshed');
//             socket.emit(messageTypes.joinRequested, user);

//             return this.users[user.id];
//         }
//     }

//     addUser(socket, user) {
//         logger.info({user: user.toLog()}, 'Adding user');

//         this.users[user.id] = user;
//         socket.user = user; // middleware adds this for subsequent messages
//         socket.request.session.user = user;
//         socket.request.session.save(); // we have to do this explicitly

//         socket.emit(messageTypes.joinRequested, user);
//         return socket.broadcast.emit(messageTypes.userJoined, user);
//     }
// };
