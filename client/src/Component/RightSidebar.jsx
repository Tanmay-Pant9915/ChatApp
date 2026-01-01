import React from "react";
import assets from "../assets/assets";
import { useContext } from "react";
import { ChatContext } from "../../context/ChatContext";
import { AuthContext } from "../../context/AuthContext";


const RightSidebar = () => {

  const {selectedUser , messages} = useContext(ChatContext);
  const {logout , onlineUsers} = useContext(AuthContext);

  const msgImages = messages
  .filter(msg => msg.image)
  .map(msg => msg.image);




  return (
    selectedUser && (
      <div
        className={`bg-[#8185b2]/10 text-white h-full min-h-0 flex flex-col
        ${selectedUser ? "max-md:hidden" : ""}`}
      >
        {/* 🔹 SCROLLABLE CONTENT */}
        <div className="flex-1 overflow-y-auto">
          <div className="pt-16 flex flex-col items-center gap-2 text-sm font-light text-center px-5">
            <img
              src={selectedUser?.profilePic || assets.avatar_icon}
              alt=""
              className="w-20 aspect-square rounded-full"
            />

            <h1 className="text-xl font-medium flex items-center gap-2">
              {onlineUsers.includes(selectedUser._id) && (<span className="w-2 h-2 rounded-full bg-green-500"></span>)}
              {selectedUser.fullName}
            </h1>

            <p>{selectedUser.bio}</p>
          </div>

          <hr className="border-[#ffffff50] my-4 mx-5" />

          <div className="px-5 text-sm">
            <p className="mb-2">Media</p>

            <div className="grid grid-cols-2 gap-4 opacity-80">
              {msgImages.map((url, index) => (
                <div
                  key={index}
                  onClick={() => window.open(url)}
                  className="cursor-pointer rounded overflow-hidden"
                >
                  <img
                    src={url}
                    alt=""
                    className="h-24 w-full object-cover rounded-md hover:opacity-100 transition"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div onClick={()=>logout()} className="shrink-0 flex justify-center p-4">
          <button className="bg-linear-to-r from-purple-400 to-violet-600 text-white text-sm font-light py-2 px-20 rounded-full">
            LogOut
          </button>
        </div>
      </div>
    )
  );
};

export default RightSidebar;
