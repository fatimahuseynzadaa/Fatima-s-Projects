import { Component } from "react";

class Header extends Component {
  render() {
    return (
      <div className="header">
        <img src={this.props.image}></img>
        <div className="duo">
          <h5>{this.props.title}</h5>
          <p>{this.props.paragraph}</p>
          <p>{this.props.price}</p>
        </div>
      </div>
    );
  }
}

export default Header;
