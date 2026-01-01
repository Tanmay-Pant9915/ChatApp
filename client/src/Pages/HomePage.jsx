import React from "react";
import RightSidebar from "../Component/RightSidebar";
import ChatContainer from "../Component/ChatContainer";
import SideBar from "../Component/SideBar";
import { useContext } from "react";
import { ChatContext } from "../../context/ChatContext";

const HomePage = () => {
  const {selectedUser} = useContext(ChatContext);
  return (
    <div className="w-full h-screen px-4 sm:px-[8%] py-6 overflow-hidden">
      <div className={`border-2 border-y-gray-600 rounded-2xl overflow-hidden h-full grid grid-cols-1 relative 
        ${selectedUser ? "md:grid-cols-[1fr_1.5fr_1fr] xl:grid-cols-[1fr_2fr_1fr]" : 'md:grid-cols-2'}`}>
        <SideBar />
        <ChatContainer />
        <RightSidebar />
      </div>
    </div>
  );
};


export default HomePage;
