import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AuthContext } from "./AuthContext";
import toast from "react-hot-toast";

export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [unseenMessages, setUnseenMessages] = useState({});

  const { socket, axios: http } = useContext(AuthContext);
  const handlerRef = useRef(null);

  const getUsersWithUnseenMessages = async () => {
    try {
      const { data } = await http.get("/api/v1/messages/users");
      if (data.status) {
        setUsers(data.users || []);
        setUnseenMessages(data.unseenMessages || {});
      } else {
        toast.error(data.message || "Failed to load users");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const getConversation = async (userId) => {
    if (!userId) return;
    try {
      const { data } = await http.get(
        `/api/v1/messages/${userId}/conversation`
      );
      if (data.status) {
        setMessages(data.messages || []);
        setUnseenMessages((prev) => {
          if (!prev[userId]) return prev;
          const { [userId]: _, ...rest } = prev;
          return rest;
        });
      } else {
        toast.error(data.message || "Failed to load messages");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const sendMessage = async (messageData) => {
    try {
      const { data } = await http.post(
        `/api/v1/messages/${selectedUser?._id}`,
        messageData
      );
      if (data.status) {
        setMessages((prev) => [...prev, data.message]);
      } else {
        toast.error(data.message || "Failed to send message");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    if (!socket) return;

    const onNewMessage = (newMessage) => {
      if (selectedUser && newMessage.senderId === selectedUser._id) {
        newMessage.seen = true;
        setMessages((prev) => [...prev, newMessage]);
        http
          .patch(`/api/v1/messages/${newMessage._id}/read`)
          .catch(() => {});
      } else {
        setUnseenMessages((prev) => ({
          ...prev,
          [newMessage.senderId]: (prev[newMessage.senderId] || 0) + 1,
        }));
      }
    };

    handlerRef.current = onNewMessage;
    socket.on("newMessage", onNewMessage);

    return () => {
      if (handlerRef.current) {
        socket.off("newMessage", handlerRef.current);
      } else {
        socket.off("newMessage");
      }
      handlerRef.current = null;
    };
  }, [socket, selectedUser, http]);

  const value = useMemo(
    () => ({
      messages,
      users,
      selectedUser,
      unseenMessages,
      getUsersWithUnseenMessages,
      getConversation,
      sendMessage,
      setMessages,
      setSelectedUser,
      setUnseenMessages,
    }),
    [messages, users, selectedUser, unseenMessages]
  );

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};
