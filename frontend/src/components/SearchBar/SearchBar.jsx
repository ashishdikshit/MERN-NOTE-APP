import React from "react";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { IoMdClose } from "react-icons/io";

const SearchBar = ({ value, onChange, handleSearch, onClearSearch }) => {
  return (
    <div className="w-40 sm:w-60 md:w-80 bg-white/80 backdrop-blur-lg rounded-full px-4 flex items-center shadow-lg border border-gray-200">
      <input
        className="w-full text-sm bg-transparent py-2 outline-none rounded-full text-gray-700"
        type="text"
        placeholder="Search notes..."
        value={value}
        onChange={onChange}
      />
      {value && (
        <IoMdClose
          className="text-gray-400 text-lg cursor-pointer hover:text-red-500 transition"
          onClick={onClearSearch}
        />
      )}
      <FaMagnifyingGlass
        className="text-gray-400 text-lg cursor-pointer hover:text-blue-500 transition"
        onClick={handleSearch}
      />
    </div>
  );
};

export default SearchBar;
