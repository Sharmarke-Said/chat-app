import { useContext, useEffect, useState } from "react";
import { User, LogOut } from "lucide-react";
import { ChatContext } from "../context/ChatContext";
import { AuthContext } from "../context/AuthContext";
import defaultImage from "../assets/default.jpg";

const RightSidebar = () => {
  const { selectedUser, messages } = useContext(ChatContext);
  const { logout, onlineUsers } = useContext(AuthContext);
  const [msgImages, setMsgImages] = useState([]);

  useEffect(() => {
    const images = messages
      .filter((msg) => msg.image)
      .map((msg) => msg.image);
    setMsgImages(images);
  }, [messages]);

  return (
    selectedUser && (
      <div
        className={`bg-zinc-800/80 backdrop-blur-md text-white w-full relative overflow-y-scroll ${
          selectedUser ? "max-md:hidden" : ""
        }`}
      >
        <div className="pt-16 flex flex-col items-center gap-2 text-sm font-light mx-auto">
          <img
            src={selectedUser?.profilePic || defaultImage}
            alt="User Profile"
            className="w-24 aspect-[1/1] rounded-full object-cover"
          />
          <h1 className="px-10 text-xl font-medium mx-auto flex items-center gap-2">
            {onlineUsers.includes(selectedUser._id) && (
              <p className="w-2.5 h-2.5 rounded-full bg-green-500"></p>
            )}
            {selectedUser.fullName}
          </h1>
          <p className="px-10 mx-auto text-gray-300">
            {selectedUser.bio}
          </p>
        </div>

        <hr className="border-gray-600 my-6" />
        <div className="px-5 text-sm">
          <p className="font-semibold text-gray-300">Media</p>
          <div className="mt-4 max-h-[250px] overflow-y-scroll grid grid-cols-2 gap-4 opacity-90">
            {msgImages.map((url, index) => (
              <div
                key={index}
                onClick={() => window.open(url)}
                className="cursor-pointer rounded overflow-hidden shadow-lg transition-transform hover:scale-105"
              >
                <img
                  src={url}
                  alt=""
                  className="w-full h-full object-cover rounded-md"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-auto p-5 text-center">
          <button
            onClick={() => logout()}
            className="bg-gradient-to-r from-violet-600 to-purple-600 text-white border-none text-sm font-light py-3 px-20 rounded-full cursor-pointer hover:from-violet-700 hover:to-purple-700 transition"
          >
            <LogOut size={16} className="inline-block mr-2" /> Logout
          </button>
        </div>
      </div>
    )
  );
};

export default RightSidebar;
