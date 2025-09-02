const Footer = () => {
  return (
    <footer className="bg-zinc-900 text-gray-400 py-8 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto text-center">
        <div className="flex flex-col md:flex-row justify-center md:space-x-8 mb-4">
          <a
            href="/about"
            className="hover:text-violet-400 transition-colors"
          >
            About Us
          </a>
          <a
            href="/contact"
            className="hover:text-violet-400 transition-colors"
          >
            Contact
          </a>
          <a
            href="/terms"
            className="hover:text-violet-400 transition-colors"
          >
            Terms of Service
          </a>
          <a
            href="/privacy"
            className="hover:text-violet-400 transition-colors"
          >
            Privacy Policy
          </a>
        </div>
        <p className="text-sm">
          &copy; {new Date().getFullYear()} ChatApp. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
