import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import SailLogo from "../components/SailLogo";

export default function Navbar() {
  // Always set dark mode on mount
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <nav className="backdrop-blur-xl bg-gray-900/80 border-b border-gray-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-3"
        >
          <Link to="/" className="flex items-center gap-3">
            <SailLogo className="w-16 h-16" />
            <span className="text-2xl font-extrabold text-blue-400">
              SAIL
            </span>
          </Link>
        </motion.div>

        {/* Links */}
        <div className="flex items-center gap-8">
          <Link
            to="/upload"
            className="text-gray-300 hover:text-blue-400 font-medium transition"
          >
            Upload
          </Link>

          <Link
            to="/history"
            className="text-gray-300 hover:text-blue-400 font-medium transition"
          >
            History
          </Link>

          <Link
            to="/docs"
            className="text-gray-300 hover:text-blue-400 font-medium transition"
          >
            Docs
          </Link>
        </div>
      </div>
    </nav>
  );
}
