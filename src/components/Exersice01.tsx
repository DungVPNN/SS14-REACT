import React, { Component } from "react";

class Exercise01 extends Component {
  constructor(props:{}) {
    super(props);
    this.state = {
      userName: "Dang Dung", 
    };
  }

  render() {
    return (
      <div>
        <h2>Xin chào, {this.state.userName}</h2>
      </div>
    );
  }
}

export default Exercise01;
