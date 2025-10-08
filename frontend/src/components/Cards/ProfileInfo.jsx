import { getInitials } from "@/utils/helper";
import React from "react";

const ProfileInfo = ({ onLogout, userInfo }) => {
  return (
    <div className="flex items-center gap-3 bg-white/70 px-3 py-2 rounded-full shadow-sm">
      <div className="flex w-12 h-12 items-center justify-center rounded-full text-gray-900 font-bold bg-gradient-to-r from-blue-200 to-purple-200 shadow-md">
        {getInitials(userInfo?.username)}
      </div>
      <div className="text-sm font-medium text-gray-700">
        <p>{userInfo?.username}</p>
      </div>
      <button
        className="text-sm bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-lg hover:opacity-80 transition"
        onClick={onLogout}
      >
        Logout
      </button>
    </div>
  );
};

export default ProfileInfo;
