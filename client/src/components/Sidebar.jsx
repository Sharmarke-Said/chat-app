import { useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { ChatContext } from "../context/ChatContext";
import { Menu, LogOut, UserCircle, Search } from "lucide-react";
import defaultImage from "../assets/default.jpg";

const Sidebar = () => {
  const {
    getUsersWithUnseenMessages,
    users,
    selectedUser,
    setSelectedUser,
    unseenMessages,
  } = useContext(ChatContext);

  const { logout, onlineUsers } = useContext(AuthContext);
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  const filteredUsers = input
    ? users.filter((user) =>
        user.fullName.toLowerCase().includes(input.toLowerCase())
      )
    : users;

  useEffect(() => {
    getUsersWithUnseenMessages();
  }, []); // ✅ empty dependency array, runs only on mount

  return (
    <div
      className={`bg-zinc-800/80 backdrop-blur-md h-full p-5 rounded-r-xl overflow-y-scroll text-white ${
        selectedUser ? "max-md:hidden" : ""
      } `}
    >
      <div className="pb-5">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold text-violet-400">
            ChatApp
          </h1>
          <div className="relative py-2 group">
            <Menu className="max-h-5 cursor-pointer" />
            <div className="absolute top-full right-0 z-20 w-32 p-5 rounded-md bg-zinc-900 border border-gray-600 text-gray-100 hidden group-hover:block">
              <p
                onClick={() => navigate("/profile")}
                className="flex items-center gap-2 cursor-pointer"
              >
                <UserCircle size={16} /> Profile
              </p>
              <hr className="my-2 border-t border-gray-500"></hr>
              <p
                onClick={async () => {
                  await logout();
                  navigate("/login");
                }}
                className="cursor-pointer text-sm flex items-center gap-2"
              >
                <LogOut size={16} /> Logout
              </p>
            </div>
          </div>
        </div>

        <div className="bg-zinc-700 rounded-full flex items-center gap-2 py-3 px-4 mt-5">
          <Search className="w-4 text-gray-400" />
          <input
            onChange={(e) => setInput(e.target.value)}
            type="text"
            className="bg-transparent border-none outline-none text-white text-sm placeholder:text-gray-400 flex-1"
            placeholder="Search user.."
          />
        </div>
      </div>

      <div className="flex flex-col">
        {filteredUsers.map((user, index) => (
          <div
            key={index}
            onClick={() => setSelectedUser(user)}
            className={`relative flex items-center gap-3 p-3 rounded-lg cursor-pointer max-sm:text-sm transition-colors ${
              selectedUser?._id === user._id
                ? "bg-violet-600/30"
                : "hover:bg-zinc-700/50"
            }`}
          >
            <img
              src={user?.profilePic || defaultImage}
              alt=""
              className="w-[40px] aspect-[1/1] rounded-full object-cover"
            />
            <div className="flex flex-col leading-5">
              <p className="font-medium">{user.fullName}</p>
              {onlineUsers.includes(user._id) ? (
                <span className="text-green-400 text-xs">Online</span>
              ) : (
                <span className="text-neutral-400 text-xs">
                  Offline
                </span>
              )}
            </div>
            {unseenMessages[user._id] > 0 && (
              <p className="absolute top-4 right-4 text-xs h-5 w-5 flex justify-center items-center rounded-full bg-violet-500/50">
                {unseenMessages[user._id]}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
