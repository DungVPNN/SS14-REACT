import React, { Component } from "react";

class GenderForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      gender: "",
    };
  }

  handleChange = (e) => {
    this.setState({
      gender: e.target.value,
    });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    console.log("Giới tính:", this.state.gender);
  };

  render() {
    return (
      <div>
        <h2>Giới tính:</h2>
        <form onSubmit={this.handleSubmit}>
          <div>
            <input
              type="radio"
              name="gender"
              value="Nam"
              onChange={this.handleChange}
            />{" "}
            Nam
          </div>
          <div>
            <input
              type="radio"
              name="gender"
              value="Nữ"
              onChange={this.handleChange}
            />{" "}
            Nữ
          </div>
          <div>
            <input
              type="radio"
              name="gender"
              value="Khác"
              onChange={this.handleChange}
            />{" "}
            Khác
          </div>
          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}

export default GenderForm;
