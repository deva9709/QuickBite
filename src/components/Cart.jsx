import React, { useState } from "react";
import { IoMdClose } from "react-icons/io";
import { FaShoppingCart } from "react-icons/fa";
import ItemCard from "./ItemCard";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const [activeCart, setActiveCart] = useState(false);

  const cartItems = useSelector((state) => state.cart.cart);
  const totalQty = cartItems.reduce((totalQty, item) => totalQty + item.qty, 0);
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.qty * item.price,
    0
  );

  const navigate = useNavigate();

  return (
    <>
      <div
        className={`fixed right-0 top-0 w-full lg:w-[22vw] h-full p-7 bg-white/95 shadow-2xl rounded-l-3xl mb-3 ${
          activeCart ? "translate-x-0" : "translate-x-full"
        } transition-all duration-500 z-50 animate-slide-in`}
      >
        <div className="flex justify-between items-center mb-6">
          <span className="text-2xl font-extrabold text-green-800 tracking-wide">My Order</span>
          <IoMdClose
            onClick={() => setActiveCart(!activeCart)}
            className="border-2 border-green-400 text-green-700 font-bold p-2 text-2xl rounded-full hover:text-red-400 hover:border-red-400 cursor-pointer transition-all duration-200"
          />
        </div>

        {cartItems.length > 0 ? (
          <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
            {cartItems.map((food) => (
              <ItemCard
                key={food.id}
                id={food.id}
                name={food.name}
                price={food.price}
                img={food.img}
                qty={food.qty}
              />
            ))}
          </div>
        ) : (
          <h2 className="text-center text-xl font-bold text-gray-400 mt-20 animate-fade-in">
            Your cart is empty
          </h2>
        )}

        <div className="absolute bottom-0 left-0 w-full px-7 pb-7">
          <div className="flex justify-between mb-2">
            <h3 className="font-semibold text-green-700">Items: {totalQty}</h3>
            <h3 className="font-semibold text-green-700">Total: ₹{totalPrice}</h3>
          </div>
          <hr className="w-full my-2 border-green-200" />
          <button
            onClick={() => navigate("/success")}
            className="bg-gradient-to-r from-green-400 to-green-600 font-bold px-4 py-3 text-white rounded-xl w-full mb-2 shadow-lg hover:from-green-500 hover:to-green-700 transition-all duration-300"
            disabled={cartItems.length === 0}
          >
            Checkout
          </button>
        </div>
      </div>
      <FaShoppingCart
        onClick={() => setActiveCart(!activeCart)}
        className={`rounded-full bg-green-500 shadow-xl text-5xl p-3 fixed bottom-6 right-6 text-white cursor-pointer hover:scale-110 transition-transform duration-300 ${
          totalQty > 0 ? "animate-bounce" : ""
        }`}
        title="View Cart"
      />
    </>
  );
};

export default Cart;
