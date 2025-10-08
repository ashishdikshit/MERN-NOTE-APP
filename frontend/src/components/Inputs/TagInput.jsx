import React from "react";
import { useState } from "react";
import { MdAdd, MdClose } from "react-icons/md";

const TagInput = ({ tags, setTags }) => {
  const [inputValue, setInputValue] = useState("");
  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const addNewTag = () => {
    if (inputValue.trim() !== "") {
      setTags([...tags, inputValue.trim()]);
      setInputValue("");
    }
  };
  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      addNewTag();
    }
  };
  return (
    <div className="w-full">
      {/* Existing Tags */}
      {tags?.length > 0 && (
        <div className="flex items-center gap-2 flex-wrap mt-3">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="flex items-center gap-2 text-sm text-blue-800 bg-blue-50 px-3 py-1 rounded-full shadow-sm hover:bg-blue-100 transition-all duration-200"
            >
              #{tag}
              <button
                onClick={() => handleRemoveTag(tag)}
                className="text-gray-400 hover:text-red-500 transition duration-200"
              >
                <MdClose />
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Input for Adding New Tags */}
      <div className="flex items-center gap-3 mt-4">
        <input
          type="text"
          className="flex-1 text-sm bg-white border border-gray-300 px-4 py-2 rounded-lg outline-none shadow-sm focus:ring-2 focus:ring-blue-400 placeholder-gray-400 transition-all duration-200"
          placeholder="Add a tag..."
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
        />
        <button
          onClick={addNewTag}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:scale-110 transition-all duration-300 shadow-md"
        >
          <MdAdd className="text-2xl" />
        </button>
      </div>
    </div>
  );
};

export default TagInput;
