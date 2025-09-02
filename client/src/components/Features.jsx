import { MessageCircle, Zap, Shield, Image } from "lucide-react";

const featuresData = [
  {
    icon: MessageCircle,
    title: "Real-time Messaging",
    description:
      "Send and receive messages instantly with our high-performance chat engine. No delays, just seamless conversation.",
  },
  {
    icon: Zap,
    title: "Blazing Fast Performance",
    description:
      "Built for speed, ChatApp ensures a smooth, lag-free experience even with large groups and heavy message traffic.",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description:
      "Your conversations are end-to-end encrypted, ensuring that your data remains private and secure from prying eyes.",
  },
  {
    icon: Image,
    title: "Rich Media Sharing",
    description:
      "Easily share photos, videos, and files with your contacts. Express yourself and exchange moments effortlessly.",
  },
];

const Features = () => {
  return (
    <section className="bg-gray-800 text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 text-violet-400">
          Why Choose ChatApp?
        </h2>
        <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
          We've built a platform that combines powerful features with
          a simple, intuitive design.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuresData.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-center bg-zinc-700 p-8 rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300"
            >
              <div className="bg-violet-500 p-4 rounded-full mb-4">
                <feature.icon size={36} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-300 text-center">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
