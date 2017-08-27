const uuid = require('node-uuid');
const config = require('../../common/config');
const logger = require('./../logger');
const {messageTypes} = config;

module.exports = class Room {
    constructor(io) {
        this.io = io;
        this.id = uuid();
        // this.users = {};
        // this.disconnectedUsers = {};
    }

    addListenersToSocket(socket) {
        this.namespace = this.io.of(`/${this.id}`);
        // socket.on(messageTypes.usersRequested, (data) => onUsersRequested(this.io, socket, data));
        // socket.on(messageTypes.joinRequested, (data) => onJoinRequested(io, socket, data));
        // socket.on(messageTypes.messageAdded, (data) => onMessageAdded(this.io, socket, data));
        // socket.on(messageTypes.userStartedTyping, (data) => onTypingStarted(this.io, socket, data));
        // socket.on(messageTypes.userStoppedTyping, (data) => onTypingStopped(this.io, socket, data));
        // socket.on('disconnect', () => onDisconnect(this.io, socket));
    }

    toLog() {
        return {id: this.id}
    }

    // addUser(socket, user) {
    //     logger.info({user}, 'Adding user');

    //     this.users[user.id] = user;
    //     socket.user = user; // middleware adds this for subsequent messages
    //     socket.request.session.user = user;
    //     socket.request.session.save(); // we have to do this explicitly

    //     socket.emit(messageTypes.joinRequested, user);
    //     return socket.broadcast.emit(messageTypes.userJoined, user);
    // }

    // addUser()

    // removeUser(user) {
    //     this.namespace.remove(user.socket);
    // }
};
