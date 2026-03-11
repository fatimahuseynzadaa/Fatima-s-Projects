import { Component } from "react";

class Card extends Component {
  render() {
    return (
      <div className="card">
        <div className="ikili">
          <div className="number">{this.props.reqem}</div>
          <i class="fa-regular fa-heart"></i>
        </div>

        <img src={this.props.image}></img>
        <div className="stars">
          <i class="fa-regular fa-star"></i>
          <i class="fa-regular fa-star"></i>
          <i class="fa-regular fa-star"></i>
          <i class="fa-regular fa-star"></i>
          <i class="fa-regular fa-star"></i>
        </div>
        <h6>
          AKKON – For Dodge Grand Caravan Black Headlights Head Lamps Driver
        </h6>
        <h6>{this.props.metn}</h6>
        <p>{this.props.price} AZN</p>
        <button>Add to cart</button>
      </div>
    );
  }
}

export default Card;
