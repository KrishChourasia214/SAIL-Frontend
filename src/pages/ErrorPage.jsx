import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";

export default function ErrorPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const error = location.state?.error || "An unexpected error occurred";

  return (
    <div className="min-h-screen px-6 py-16 bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-10 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="flex justify-center mb-6"
        >
          <ExclamationTriangleIcon className="h-24 w-24 text-red-500" />
        </motion.div>

        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
          Oops! Something went wrong
        </h1>

        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
          {typeof error === "string" ? error : error.message || "An unexpected error occurred"}
        </p>

        {error.details && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-8 text-left">
            <p className="text-sm text-red-800 dark:text-red-200 font-mono">
              {error.details}
            </p>
          </div>
        )}

        <div className="flex gap-4 justify-center">
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-xl font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition"
          >
            Go Back
          </button>
          <button
            onClick={() => navigate("/")}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition"
          >
            Go Home
          </button>
        </div>
      </motion.div>
    </div>
  );
}

