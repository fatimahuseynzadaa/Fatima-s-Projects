import React, { useState } from "react";

const Item = () => {
  const [count, setCount] = useState(1);
  const price=parseFloat(24.99);

  const increment = () => {
    setCount(count + 1);
  };
  const decrement = () => {
    setCount(prev=> prev>1 ? prev-1 : 1);
  };

  const totalPrice=(count*price).toFixed(2);



  return (
    <>
      <div className="iki">
        <div className="image">
          <img src="https://i.ytimg.com/vi/V-fpOlZQxvA/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBcX1XscbFOOmlsbw23KxeUt_-eYg"></img>
        </div>
        <div className="umumi">
          <div className="peeling">
            <img src="https://productimages.hepsiburada.net/s/148/375-375/110000102759712.jpg"></img>
            <div className="yuz">
              s<h4> Yuz peelingi</h4>
            </div>

            <div className="trio">
             <button onClick={decrement}>-</button>
              <span>{count}</span>
              <button onClick={increment}>+</button>
            </div>
            <div className="endirim">
              <p>Endirimli mehsul</p>
              <p>{price}</p>

              {/* <p>Qazancin:{this.state.count * this.state.qiymet}AZN</p> */}
            </div>
          </div>
          <div className="single">
            <h4>Səbət xülasəsi</h4>
            <div className="first">
              <p>Araliq cem </p>
              <p>37.23AZN</p>
            </div>

            <div className="second">
              <p>Catdirilma meblegi </p>
              <p>3.23AZN</p>
            </div>
            <div className="third">
              <p>Umumi</p>
              <p>Total Price : {totalPrice}</p>
            </div>
            <button>Sebeti tesdiqle</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Item;
