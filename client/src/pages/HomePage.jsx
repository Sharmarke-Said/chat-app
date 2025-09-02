// import React, { useContext, useState } from "react";
// import Sidebar from "../components/Sidebar";
// import ChatContainer from "../components/chatContainer";
// import RightSidebar from "../components/RightSidebar";
// import { ChatContext } from "../context/ChatContext";

// const HomePage = () => {
//   const { selectedUser } = useContext(ChatContext);

//   return (
//     <div className="border w-full h-screen sm:px-[15%] sm:py-[5%]">
//       <div
//         className={`backdrop-blur-xl border-2 border-gray-600 rounded-2xl overflow-hidden h-[100%] grid grid-cols-1 relative ${
//           selectedUser
//             ? "md:grid-cols-[1fr_1.5fr_1fr] xl:grid-cols-[1fr_2fr_1fr]"
//             : "md:grid-cols-2"
//         }`}
//       >
//         <Sidebar />
//         <ChatContainer />
//         <RightSidebar />
//       </div>
//     </div>
//   );
// };

// export default HomePage;
import React, { useContext } from "react";
import Sidebar from "../components/Sidebar";
import ChatContainer from "../components/chatContainer";
import RightSidebar from "../components/RightSidebar";
import { ChatContext } from "../context/ChatContext";

const HomePage = () => {
  const { selectedUser } = useContext(ChatContext);

  return (
    <div className="bg-gray-100 dark:bg-zinc-900 w-full h-screen sm:px-[5%] sm:py-[2%] flex items-center justify-center">
      <div
        className={`bg-zinc-900/50 backdrop-blur-xl border-2 border-gray-700 rounded-3xl overflow-hidden w-full h-[95%] grid grid-cols-1 relative shadow-2xl ${
          selectedUser
            ? "md:grid-cols-[1fr_1.5fr_1fr] xl:grid-cols-[1fr_2fr_1fr]"
            : "md:grid-cols-[1fr_2fr]"
        }`}
      >
        <Sidebar />
        <ChatContainer />
        <RightSidebar />
      </div>
    </div>
  );
};

export default HomePage;
