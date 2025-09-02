import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  Image,
  Pencil,
  Save,
  ArrowLeft,
  Info,
} from "lucide-react";
import { AuthContext } from "../context/AuthContext";

const ProfilePage = () => {
  const { authUser, updateProfile } = useContext(AuthContext);
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [name, setName] = useState(authUser.fullName);
  const [bio, setBio] = useState(authUser.bio);
  const navigate = useNavigate();

  useEffect(() => {
    if (!selectedImage) {
      setPreviewUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(selectedImage);
    setPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedImage]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedImage) {
      await updateProfile({ fullName: name, bio });
      navigate("/home");
      return;
    }
    const reader = new FileReader();
    reader.readAsDataURL(selectedImage);
    reader.onload = async () => {
      const base64Image = reader.result;
      await updateProfile({
        profilePic: base64Image,
        fullName: name,
        bio,
      });
      navigate("/home");
    };
  };

  return (
    <div className="min-h-screen bg-zinc-900 text-gray-300 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-white/5 dark:bg-zinc-800/30 backdrop-blur-md border-2 border-gray-700/50 flex flex-col md:flex-row items-center justify-between rounded-3xl p-8 shadow-2xl">
        {/* LOGO / Avatar Preview */}
        <div className="flex flex-col items-center mx-10 max-sm:mt-10 mb-8 md:mb-0">
          <div className="relative w-44 h-44 rounded-full border-4 border-violet-500 overflow-hidden shadow-xl">
            <img
              src={
                previewUrl ||
                authUser?.profilePic ||
                "https://via.placeholder.com/150"
              }
              className="w-full h-full object-cover"
              alt="Profile Avatar"
            />
            <label
              htmlFor="avatar"
              className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 opacity-0 hover:opacity-100 transition-opacity cursor-pointer"
            >
              <Pencil size={32} className="text-white" />
            </label>
            <input
              type="file"
              onChange={(e) => setSelectedImage(e.target.files[0])}
              id="avatar"
              accept=".png, .jpg, .jpeg"
              className="hidden"
            />
          </div>
          <h2 className="text-3xl font-bold mt-4 text-white">
            {authUser.fullName}
          </h2>
          <p className="text-gray-400 text-center max-w-sm mt-2">
            {authUser.bio}
          </p>
        </div>

        {/* FORM */}
        <form
          className="flex flex-col gap-6 p-8 bg-zinc-700/50 rounded-2xl w-full md:w-auto md:flex-1"
          onSubmit={handleSubmit}
        >
          <h3 className="text-2xl font-bold mb-4 text-white text-center">
            Update Profile
          </h3>

          {/* Name Input */}
          <div className="relative">
            <User
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              onChange={(e) => setName(e.target.value)}
              value={name}
              placeholder="Your name"
              className="w-full p-3 pl-10 bg-zinc-600/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 placeholder-gray-400"
            />
          </div>

          {/* Bio Input */}
          <div className="relative">
            <Info
              className="absolute left-3 top-4 text-gray-400"
              size={18}
            />
            <textarea
              rows={4}
              placeholder="Your bio..."
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full p-3 pl-10 bg-zinc-600/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 placeholder-gray-400"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              type="submit"
              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-purple-600 text-white p-3 rounded-full font-bold text-lg cursor-pointer hover:from-violet-700 hover:to-purple-700 transition"
            >
              <Save size={20} /> Save Changes
            </button>
            <button
              type="button"
              onClick={() => navigate("/home")}
              className="flex-1 flex items-center justify-center gap-2 bg-gray-600/50 text-white p-3 rounded-full font-bold text-lg cursor-pointer hover:bg-gray-700 transition"
            >
              <ArrowLeft size={20} /> Go Back
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
