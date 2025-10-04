import { useState } from "react";

import PLANTS from "./data";

import Cart from "./components/Cart/Cart";
import Plants from "./components/Plants/Plants";

export default function App() {
  const [cart, setCart] = useState([]);
  const addToCart = (plant) => {
    // check if item is in cart
    const itemExists = cart.find((cartItem) => cartItem.id === plant.id);

    // if it IS in cart, increase its quantity by 1
    if (itemExists) {
      const newCartArray = cart.map((cartItem) =>
        cartItem.id === plant.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      );
      setCart(newCartArray);
    } else {
      // if NOT in cart, add to cart
      const newCartArray = [...cart, { ...plant, quantity: 1 }];
      setCart(newCartArray);
    }
  };

  const removeFromCart = (plant) => {
    const newCartArray = cart
      .map((cartItem) =>
        cartItem.id === plant.id
          ? { ...cartItem, quantity: cartItem.quantity - 1 }
          : cartItem
      )
      .filter((cartItem) => cartItem.quantity > 0);
    setCart(newCartArray);
  };
  return (
    <>
      <header>
        <h1>Proper Plants</h1>
      </header>
      <main>
        <Plants plants={PLANTS} addToCart={addToCart} />
        <Cart
          cart={cart}
          removeFromCart={removeFromCart}
          addToCart={addToCart}
        />
      </main>
    </>
  );
}
