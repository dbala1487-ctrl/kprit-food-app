import React from "react";

import { useSelector, useDispatch } from "react-redux";
// Import useSelector and useDispatch from Redux
import { clearCart, decrementCart, incrementCart, removeFromCart } from "./CartSlice";
// Import cart actions from CartSlice

import { ToastContainer } from "react-toastify";
// Import ToastContainer and toast for notifications
import { toast } from "react-toastify";

import {QRCode} from "react-qr-code";
// Import QRCode to generate QR code

function Cart() {
  // Create Cart component

  let cartItems = useSelector((globalState) => globalState.cart || []);
  // Get cart items from Redux store
  let totalAmount = cartItems.reduce( (total, item)=> total + (item.price * item.quantity), 0
);// Calculate the total amount of all cart items
  let dispatch = useDispatch();
  // Initialize dispatch to perform cart actions

  return (
    <div className="cart-container">
      // Main container for cart page

      <h1>🛒 My Cart Details</h1>
        {/* Display cart heading */}
      <ToastContainer position="top-right" autoClose={5000} />
      {/* Display notification messages */}


<button onClick={() => {dispatch(clearCart());toast.error(`Cart Clear....!`);}}>  
  {/* Display notification messages */}
                Clear Cart
              </button>
      {cartItems.length === 0 ? (
      
        <h2>Your Cart is Empty!</h2>
        // Display message if cart is empty
      ) : (

        cartItems.map((item) => (
          // Display all products added to cart

          <div className="cart-item" key={item.id}>
            // Create a separate card for each cart item

            <h3>Product Name: {item.name}</h3>
             {/* Display product name */}

            <h3>Price: ₹{item.price}</h3>
             {/* Display product price */}

            <h3>Quantity: {item.quantity}</h3>
             {/* Display product quantity */}

            <h3>
              Total Price: ₹{item.price * item.quantity}
              {/* Calculate the total price of each product */}
            </h3>


            <button onClick={() => {dispatch(removeFromCart(item));toast.error(`Product ${item.name} removed from cart successfully!`);}}>
              {/* Calculate the total price of each product */}
  
                Remove
              </button>
            <button onClick={() => {dispatch(incrementCart(item));toast.error(`Product ${item.name} Increment to cart successfully!`);}}>  
              {/* Button to increase product quantity */}

                +
              </button>
              <button onClick={() => {dispatch(decrementCart(item));toast.error(`Product ${item.name} Decrement from cart successfully!`);}}>  
                {/* Button to decrese product quantity */}

                -
              </button>
          </div>

          

        ))

      )}
      <h1>The total Amount {totalAmount} </h1>
      {/* Display the final total amount */}
      <QRCode value = {`upi://pay?pa=div832837@axl&pn=divya&am=${totalAmount.toFixed(2)}&cu=INR`} />
      {/* Generate QR code for online payment */}
    </div>
  );
}

export default Cart;