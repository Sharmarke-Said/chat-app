import { Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import LandingPage from "./pages/LandingPage";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import Spinner from "./components/Spinner";

const App = () => {
  const { authUser, loading } = useContext(AuthContext); // Show a loading screen while auth is being checked

  if (loading) {
    return <Spinner />;
  }

  return (
    <div className="bg-white dark:bg-zinc-900 min-h-screen">
      <Toaster />
      <Routes>
        {/* Public Routes */}
        <Route
          path="/"
          element={
            !authUser ? <LandingPage /> : <Navigate to="/home" />
          }
        />
        <Route
          path="/login"
          element={
            !authUser ? <LoginPage /> : <Navigate to="/home" />
          }
        />

        {/* Private Routes */}
        <Route
          path="/home"
          element={authUser ? <HomePage /> : <Navigate to="/login" />}
        />
        <Route
          path="/profile"
          element={
            authUser ? <ProfilePage /> : <Navigate to="/login" />
          }
        />
      </Routes>
    </div>
  );
};

export default App;
