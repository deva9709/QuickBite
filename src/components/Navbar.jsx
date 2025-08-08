import React from "react";
import { useDispatch } from "react-redux";
import { setSearch } from "../redux/slices/SearchSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  return (
    <nav className="flex flex-col lg:flex-row justify-between items-center py-5 px-8 mb-10 bg-white/80 shadow-lg rounded-b-2xl animate-fade-in">
      <div className="flex flex-col gap-1">
        <h3 className="text-lg font-semibold text-green-700 tracking-wide animate-pulse">
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}
        </h3>
        <h1 className="text-3xl font-extrabold text-green-900 drop-shadow-lg tracking-tight">QuickBite Foods</h1>
      </div>
      <div className="w-full lg:w-[25vw] mt-4 lg:mt-0">
        <input
          type="search"
          name="search"
          placeholder="Search delicious food..."
          autoComplete="off"
          onChange={(e) => dispatch(setSearch(e.target.value))}
          className="p-3 border-2 border-green-300 text-base rounded-xl outline-none w-full focus:border-green-500 transition-all duration-300 shadow-sm"
        />
      </div>
    </nav>
  );
};

export default Navbar;
