import { Component } from "react";

export class Component3 extends Component {
  constructor() {
    super();
    this.state = { msg: "hi this is sampada" };

    // ✅ bind 'this' so it works inside handlemsg()
    this.handlemsg = this.handlemsg.bind(this);
  }

  handlemsg() {
    this.setState({ msg: "hello this is sravanthi" });
  }

  render() {
    return (
      <>
        <p>hi</p>
        <h3>{this.state.msg}</h3>
        <button onClick={this.handlemsg}>click</button>
      </>
    );
  }
}
