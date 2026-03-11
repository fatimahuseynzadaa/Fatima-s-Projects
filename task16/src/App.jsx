import React, { Component } from "react";
import Header from "./components/Header";
import iconbox from "./img/iconbox.svg";
import iconbox2 from "./img/iconbox2.svg";
import iconbox3 from "./img/iconbox3.svg";
import products from "./data/product.js";

import Card from "./components/Card";
export class App extends Component {
  render() {
    return (
      <div>
        <div className="headers">
          <Header
            title="Original Products"
            image={iconbox}
            paragraph="Vestibulum ante ipsum primis in faucibus."
          />
          <Header
            title="Affordable Rates"
            image={iconbox2}
            paragraph="Vestibulum ante ipsum primis in faucibus."
          />
          <Header
            title="Wide variety"
            image={iconbox3}
            paragraph="Vestibulum ante ipsum primis in faucibus."
          />
        </div>
        <div className="cards">
          {products.map((item, index) => (
            <Card
              key={index}
              title={item.title}
              price={item.price}
              image={item.image}
            />
          ))}
        </div>
      </div>
    );
  }
}

export default App;
