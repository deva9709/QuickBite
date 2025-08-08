import React from "react";
import { AiFillStar } from "react-icons/ai";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/slices/CartSlice";

const FoodCard = ({ id, name, price, desc, img, rating, handleToast }) => {
  const dispatch = useDispatch();

  return (
    <div className="font-bold w-[250px] bg-white p-5 flex flex-col rounded-xl gap-2 shadow-lg hover:shadow-2xl transition-all duration-300 group">
      <img
        src={img}
        alt={name}
        className="w-auto h-[130px] rounded-lg group-hover:scale-105 cursor-pointer transition-transform duration-300 ease-in-out"
      />
      <div className="text-base flex justify-between items-center mt-2">
        <h2 className="font-semibold text-green-900">{name}</h2>
        <span className="text-green-600 bg-green-100 px-2 py-1 rounded-lg">₹{price}</span>
      </div>
      <p className="text-sm font-normal text-gray-600">{desc.slice(0, 50)}...</p>
      <div className="flex justify-between items-center mt-2">
        <span className="flex items-center text-yellow-500">
          <AiFillStar className="mr-1" /> {rating}
        </span>
        <button
          onClick={() => {
            dispatch(
              addToCart({ id, name, price, rating, img, qty: 1 })
            );
            handleToast(name);
          }}
          className="p-2 text-white bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 rounded-xl text-sm shadow-md transition-all duration-300"
        >
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default FoodCard;
