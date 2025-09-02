import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="bg-gray-900 text-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto flex flex-col items-center text-center max-w-4xl">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
          Connect and Collaborate with{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-violet-600 animate-pulse">
            ChatApp
          </span>
        </h1>
        <p className="text-lg sm:text-xl text-gray-400 mb-8 max-w-2xl">
          Experience seamless, real-time communication. Chat with
          friends, family, and colleagues instantly, securely, and
          effortlessly.
        </p>
        <Link
          to="/login"
          className="px-8 py-4 text-lg font-bold rounded-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 transition-transform transform hover:scale-105 shadow-lg"
        >
          Get Started - It's Free
        </Link>
      </div>
    </section>
  );
};

export default Hero;
