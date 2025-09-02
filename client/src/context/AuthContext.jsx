import {
  createContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { io } from "socket.io-client";

const backendUrl = import.meta.env.VITE_BACKEND_URL;
axios.defaults.baseURL = backendUrl;

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [authUser, setAuthUser] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [socket, setSocket] = useState(null);
  const [loading, setLoading] = useState(true);

  // Use useCallback to memoize the function, preventing re-creations
  const checkAuth = useCallback(async () => {
    setLoading(true); // Start loading
    try {
      const { data } = await axios.get("/api/v1/users/me");
      if (data.status) {
        setAuthUser(data.user);
        connectSocket(data.user);
      } else {
        // If status is false, clear the auth state
        setAuthUser(null);
        localStorage.removeItem("token");
        setToken(null);
      }
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || "Authentication check failed"
      );
      setAuthUser(null);
      localStorage.removeItem("token");
      setToken(null);
    } finally {
      setLoading(false); // End loading regardless of success or failure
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

        // ✅ use Authorization Bearer header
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

  const updateProfile = async (body) => {
    try {
      // ✅ use PATCH/PUT instead of GET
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

  const connectSocket = async (userData) => {
    if (!userData || socket?.connected) return;

    const newSocket = io(backendUrl, {
      query: { userId: userData._id },
    });

    newSocket.connect();
    setSocket(newSocket);

    newSocket.on("getOnlineUsers", (userIds) => {
      setOnlineUsers(userIds);
    });
  };

  useEffect(() => {
    // Only attempt to check auth if a token exists
    if (token) {
      axios.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${token}`;
      checkAuth();
    } else {
      // If no token exists, we're not loading.
      setLoading(false);
    }
  }, [token, checkAuth]);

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
    updateProfile,
    loading, // Expose the loading state
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
