// Components.jsx
import { Component } from "react";

export class Component2 extends Component {
  constructor() {
    super();
    this.state = {
      greetingmsg: "hello good evening lets go for coffee",
    };
  }

  handlemsg = () => {
    this.setState({
      greetingmsg: "i had beer, i won't come",
    });
  };

  render() {
    return (
      <>
        <p>hi</p>
        <h3>{this.state.greetingmsg}</h3>
        <button onClick={this.handlemsg}>click</button>
      </>
    );
  }
}
