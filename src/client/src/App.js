import React, {Component} from 'react';
import {bindActionCreators} from 'redux';
import {connect} from 'react-redux';
import * as actions from './actions';
// import MessageList from './messages/MessageList';
// import UserList from './users/UserList';
// import JoinForm from './JoinForm';
// import SendMessageForm from './SendMessageForm';
// import bind from 'lodash.bind';

class App extends Component {
  constructor (props) {
    super(props);

    // this.join = bind(this.join, this)
    // this.sendMessage = bind(this.sendMessage, this)
    // this.typing = bind(this.typing, this)
  }

  // componentWillMount () {
  //   this.props.actions.startUp()
  // }

  // join (name) {
  //   this.props.actions.join(name)
  // }

  // sendMessage (message) {
  //   this.props.actions.sendMessage(message)
  // }

  // typing () {
  //   this.props.actions.typing()
  // }

  // renderForm () {
  //   const { currentUser } = this.props

  //   if (currentUser.size === 0) {
  //     return (
  //       <JoinForm
  //         join={this.join}
  //       />
  //     )
  //   }

  //   return (
  //     <SendMessageForm
  //       typing={this.typing}
  //       sendMessage={this.sendMessage}
  //     />
  //   )
  // }

  render () {
    console.log(this.props);

    const userUi = this.props.users.map((user) => {
      return (
        <div className="User" key={user.id}>{user.nick}</div>
      );
    });

    return (
      <div className="App">
        <div className="UserList">{userUi}</div>
      </div>
    );
    // const { messages, users, userIdsTyping } = this.props
    // const form = this.renderForm()

    // return (
    //   <div>
    //     <div>
    //       <MessageList
    //         messages={messages}
    //       />
    //       <UserList
    //         {...{ userIdsTyping, users }}
    //       />
    //     </div>
    //     <div>
    //       {form}
    //     </div>
    //   </div>
    // )
  }
}

function mapStateToProps (state) {
  return {
    messages: state.get('messages'),
    users: state.get('users')
    // currentUser: state.get('currentUser'),
    // userIdsTyping: state.get('userIdsTyping')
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

