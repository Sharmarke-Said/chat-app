import {
  createContext,
  useEffect,
  useState,
  useCallback,
  useRef,
} from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { io } from "socket.io-client";

export const AuthContext = createContext();

const configureAxios = () => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  if (!axios.defaults.baseURL) {
    axios.defaults.baseURL = backendUrl;
  }
};

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [authUser, setAuthUser] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [socket, setSocket] = useState(null);
  const [loading, setLoading] = useState(true);

  // Configure axios once on component mount
  useRef(() => configureAxios()).current();

  const getCurrentUser = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await axios.get("/api/v1/users/me");
      if (data.status) {
        setAuthUser(data.user);
        connectSocket(data.user);
      } else {
        setAuthUser(null);
        localStorage.removeItem("token");
        setToken(null);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Authentication check failed"
      );
      setAuthUser(null);
      localStorage.removeItem("token");
      setToken(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (state, credentials) => {
    try {
      const { data } = await axios.post(
        `/api/v1/users/${state}`,
        credentials
      );

      if (data.status) {
        setAuthUser(data.user);
        connectSocket(data.user);

        axios.defaults.headers.common[
          "Authorization"
        ] = `Bearer ${data.token}`;

        setToken(data.token);
        localStorage.setItem("token", data.token);
        toast.success(data.message);
        return true;
      } else {
        toast.error(data.message);
        return false;
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setAuthUser(null);
    setOnlineUsers([]);
    delete axios.defaults.headers.common["Authorization"];
    socket?.disconnect();
    toast.success("Logged out successfully");
  };

  const updateUserProfile = async (body) => {
    try {
      const { data } = await axios.patch(
        "/api/v1/users/profile",
        body
      );

      if (data.status) {
        setAuthUser(data.user);
        toast.success("Profile updated");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const connectSocket = (userData) => {
    if (!userData || socket?.connected) return;

    const newSocket = io(axios.defaults.baseURL, {
      query: { userId: userData._id },
    });

    setSocket(newSocket);

    newSocket.on("getOnlineUsers", (userIds) => {
      setOnlineUsers(userIds);
    });
  };

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${token}`;
      getCurrentUser();
    } else {
      setLoading(false);
    }
  }, [token, getCurrentUser]);

  const value = {
    axios,
    authUser,
    onlineUsers,
    socket,
    setToken,
    setAuthUser,
    setOnlineUsers,
    setSocket,
    login,
    logout,
    updateUserProfile,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
