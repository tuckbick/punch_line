const uuid = require('uuid/v4');

module.exports = class User {
    constructor(socket) {
        this.socket = socket;
        this.id = uuid();

        socket.user = this; // middleware adds this for subsequent messages
        this.saveToSession();

        // socket.emit(messageTypes.joinRequested, user);
        // return socket.broadcast.emit(messageTypes.userJoined, user);
    }

    saveToSession() {
        this.socket.request.session.user = {
            id: this.id
        };
        this.socket.request.session.save(); // we have to do this explicitly
    }

    setRoom(room) {
        this.leaveRoom();
        this.room = room;
        this.joinRoom(room);
    }

    leaveRoom() {
        // this.socket.emit(`/${this.room.id}`, {action: 'leave'});
        // this.socket.on()
        // this.socket.on('/')
        // this.socket.leave(this.room);
    }

    joinRoom(room) {
        this.socket.join(room);
    }
};
