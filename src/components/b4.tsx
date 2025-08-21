import React, { Component } from "react";

class Slogan extends Component {
  constructor(props:{}) {
    super(props);
    this.state = {
      text: "Học code để đi làm",
    };
  }

  changeState = () => {
    this.setState({
      text: "Học code sẽ thành công",
    });
  };

  render() {
    return (
      <div>
        <h2>Slogan: "{this.state.text}"</h2>
        <button onClick={this.changeState}>Change state</button>
      </div>
    );
  }
}

export default Slogan;
