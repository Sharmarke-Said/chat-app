import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { AtSign, Lock, User, Info, ArrowLeft } from "lucide-react";

const LoginPage = () => {
  const [currentState, setCurrentState] = useState("Login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [bio, setBio] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const { login } = useContext(AuthContext);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (currentState === "Sign up" && !isSubmitted) {
      setIsSubmitted(true);
      return;
    }

    login(currentState === "Sign up" ? "signup" : "login", {
      fullName,
      email,
      password,
      bio,
    });
  };

  const isLoginState = currentState === "Login";

  return (
    <div className="min-h-screen bg-zinc-900 text-white flex items-center justify-center p-4">
      {/* Form Container */}
      <form
        onSubmit={onSubmitHandler}
        className="w-full max-w-md bg-white/5 dark:bg-zinc-800/30 backdrop-blur-md p-8 flex flex-col gap-6 rounded-2xl shadow-lg border border-gray-700/50"
      >
        <h2 className="font-bold text-3xl text-center text-violet-500">
          {currentState === "Sign up" && !isSubmitted
            ? "Sign Up"
            : "Welcome Back"}
        </h2>
        <p className="text-center text-gray-400 mb-4">
          {currentState === "Sign up" && !isSubmitted
            ? "Create your account"
            : "Log in to your account"}
        </p>

        {/* Full Name (Sign up only, before submitting bio) */}
        {currentState === "Sign up" && !isSubmitted && (
          <div className="relative">
            <User
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              className="w-full p-3 pl-10 bg-zinc-700/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 placeholder-gray-400"
            />
          </div>
        )}

        {/* Email & Password */}
        {!isSubmitted && (
          <>
            <div className="relative">
              <AtSign
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full p-3 pl-10 bg-zinc-700/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 placeholder-gray-400"
              />
            </div>
            <div className="relative">
              <Lock
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full p-3 pl-10 bg-zinc-700/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 placeholder-gray-400"
              />
            </div>
          </>
        )}

        {/* Bio (Sign up only after submitting name) */}
        {currentState === "Sign up" && isSubmitted && (
          <div className="relative">
            <Info
              className="absolute left-3 top-4 text-gray-400"
              size={18}
            />
            <textarea
              rows={4}
              placeholder="Bio..."
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              required
              className="w-full p-3 pl-10 bg-zinc-700/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 placeholder-gray-400"
            />
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="py-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-full cursor-pointer w-full font-bold text-lg hover:from-violet-700 hover:to-purple-700 transition"
        >
          {isLoginState
            ? "Login now"
            : isSubmitted
            ? "Create account"
            : "Next"}
        </button>

        {/* Toggle Login / Signup */}
        <p className="text-sm text-center text-gray-400">
          {isLoginState
            ? "Don't have an account? "
            : "Already have an account? "}
          <span
            onClick={() => {
              setCurrentState(isLoginState ? "Sign up" : "Login");
              setIsSubmitted(false);
            }}
            className="font-medium text-violet-500 cursor-pointer hover:underline"
          >
            {isLoginState ? "Signup here" : "Login here"}
          </span>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
