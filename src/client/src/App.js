import React, {Component} from 'react';
import {bindActionCreators} from 'redux';
import {connect} from 'react-redux';
import * as actions from './actions';

class App extends Component {
    constructor(props) {
        super(props);

        this.state = {
            currentUser: {
                nick: props.currentUser.nick
            }
        };

        this.onChangeNickInput = this.onChangeNickInput.bind(this);
        this.onBlurNickInput = this.onBlurNickInput.bind(this);
        this.onSubmitMessageReply = this.onSubmitMessageReply.bind(this);
    }

    render () {
        const state = this.state;
        const props = this.props;

        const currentUserUi = (
            <div className="CurrentUser">
                <input type="text" placeholder="Nick" value={state.currentUser.nick} onChange={this.onChangeNickInput} onBlur={this.onBlurNickInput} />
            </div>
        );

        const usersUi = (
            <div className="Users">
                {
                    props.users.map((user) => {
                        return (
                            <div className="User" key={user.id}>{user.nick} {props.currentUser.id === user.id && <span>(you)</span>}</div>
                        );
                    })
                }
            </div>
        );

        const messagesUi = (
            <div className="Messages">
                <div className="Messages__list">
                    {
                        props.messages.map((message) => {
                            const time = new Date(message.time).toLocaleTimeString('en-US');
                            const user = props.users.find((user) => message.user === user.id) || {};
                            return (
                                <div className="Message" key={message.id}>{time} | {user.nick || message.user}: {message.body}</div>
                            );
                        })
                    }
                </div>
                <form className="Messages__reply" onSubmit={this.onSubmitMessageReply}>
                    <input type="text" ref="reply" />
                </form>
            </div>
        );

        return (
            <div className="App">
                {currentUserUi}
                {usersUi}
                {messagesUi}
            </div>
        );
    }

    componentWillReceiveProps(newProps) {
        if (newProps.message !== this.state.message) {
            this.setState({message: newProps.message});
        }
        if (newProps.currentUser.nick !== this.state.currentUser.nick) {
            this.setState({currentUser: newProps.currentUser});
        }
    }

    onChangeNickInput(e) {
        this.setState({
            currentUser: {
                nick: e.target.value
            }
        });
    }

    onBlurNickInput() {
        this.props.actions.userChangedNick(this.state.currentUser.nick);
    }

    onSubmitMessageReply(e) {
        e.preventDefault();

        this.props.actions.messageSend(this.refs.reply.value);
        this.refs.reply.value = '';
    }
}

function mapStateToProps (state) {
    return {
        messages: state.get('messages').toJS(),
        users: state.get('users').toJS(),
        currentUser: state.get('currentUser').toJS()
    };
}

function mapDispatchToProps (dispatch) {
    return {
        dispatch: dispatch,
        actions: bindActionCreators(actions, dispatch)
    };
}

export default connect(
    mapStateToProps,
    mapDispatchToProps
)(App);

