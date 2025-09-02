import { useContext, useEffect, useRef, useState } from "react";
import { formatMessageTime } from "../lib/utils";
import { ChatContext } from "../context/ChatContext";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";
import defaultImage from "../assets/default.jpg";

import {
  Send,
  Image,
  ArrowLeft,
  MoreHorizontal,
  User,
} from "lucide-react";

const ChatContainer = () => {
  const {
    messages,
    selectedUser,
    setSelectedUser,
    sendMessage,
    getMessages,
  } = useContext(ChatContext);
  const { authUser, onlineUsers } = useContext(AuthContext);

  const scrollEnd = useRef();
  const [input, setInput] = useState("");

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (input.trim() === "") return null;
    await sendMessage({ text: input.trim() });
    setInput("");
  };

  const handleSendImage = async (e) => {
    const file = e.target.files[0];
    if (!file || !file.type.startsWith("image/")) {
      toast.error("Please select an image");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = async () => {
      await sendMessage({ image: reader.result });
      e.target.value = "";
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    if (selectedUser) getMessages(selectedUser._id);
  }, [selectedUser]);

  useEffect(() => {
    if (scrollEnd.current && messages) {
      scrollEnd.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  return selectedUser ? (
    <div className="h-full overflow-scroll relative bg-zinc-700/30 backdrop-blur-lg rounded-xl">
      {/* Header */}
      <div className="flex items-center gap-3 py-4 px-6 border-b border-gray-600 bg-zinc-800/50 sticky top-0 z-10">
        <img
          src={selectedUser?.profilePic || defaultImage}
          alt=""
          className="w-10 h-10 rounded-full object-cover"
        />
        <p className="flex-1 text-lg font-semibold text-white flex items-center gap-2">
          {selectedUser.fullName}
          {onlineUsers.includes(selectedUser._id) && (
            <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
          )}
        </p>
        <ArrowLeft
          onClick={() => setSelectedUser(null)}
          className="md:hidden w-6 cursor-pointer text-gray-300"
        />
        <MoreHorizontal className="max-md:hidden w-6 cursor-pointer text-gray-300" />
      </div>

      {/* Chat area */}
      <div className="flex flex-col h-[calc(100%-120px)] overflow-y-scroll p-4 pb-6">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex items-end gap-2 my-2 ${
              msg.senderId === authUser._id
                ? "justify-end"
                : "justify-start"
            }`}
          >
            <div className="flex items-end gap-2">
              <div className="text-center text-xs">
                <img
                  src={
                    msg.senderId === authUser._id
                      ? authUser?.profilePic ||
                        "https://via.placeholder.com/150"
                      : selectedUser?.profilePic ||
                        "https://via.placeholder.com/150"
                  }
                  className="w-8 h-8 rounded-full object-cover"
                  alt="Profile"
                />
                <p className="text-gray-400 mt-1">
                  {formatMessageTime(msg.createdAt)}
                </p>
              </div>
              {msg.image ? (
                <img
                  src={msg.image}
                  alt=""
                  className="max-w-[230px] border border-gray-700 rounded-xl overflow-hidden shadow-lg"
                />
              ) : (
                <p
                  className={`p-3 max-w-xs md:text-base font-light rounded-2xl break-all text-white shadow-md ${
                    msg.senderId === authUser._id
                      ? "bg-violet-600 rounded-br-none"
                      : "bg-zinc-600 rounded-bl-none"
                  }`}
                >
                  {msg.text}
                </p>
              )}
            </div>
          </div>
        ))}
        <div ref={scrollEnd} className="h-0.5"></div>
      </div>

      {/* bottom area */}
      <div className="absolute bottom-0 left-0 right-0 flex items-center gap-3 p-4 bg-zinc-800/70 backdrop-blur-md">
        <div className="flex-1 flex items-center bg-zinc-700/50 px-4 rounded-full">
          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            onKeyDown={(e) =>
              e.key === "Enter" ? handleSendMessage(e) : null
            }
            type="text"
            placeholder="Send a message..."
            className="flex-1 text-sm p-3 border-none rounded-full outline-none bg-transparent text-white placeholder-gray-400"
          />
          <input
            onChange={handleSendImage}
            type="file"
            id="image"
            accept="image/png, image/jpeg"
            hidden
          />
          <label htmlFor="image" className="cursor-pointer">
            <Image
              size={20}
              className="text-gray-400 hover:text-white transition"
            />
          </label>
        </div>
        <button
          onClick={handleSendMessage}
          className="bg-violet-600 p-3 rounded-full hover:bg-violet-700 transition"
        >
          <Send size={20} className="text-white" />
        </button>
      </div>
    </div>
  ) : (
    <div className="flex flex-col items-center justify-center gap-4 bg-zinc-800/50 max-md:hidden rounded-xl">
      <User size={64} className="text-gray-400" />
      <p className="text-xl font-medium text-white">
        Select a user to start chatting
      </p>
    </div>
  );
};

export default ChatContainer;
