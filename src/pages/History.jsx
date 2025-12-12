import { useState, useEffect, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import { getDeploymentHistory } from "../services/api";
import { ExclamationCircleIcon } from "@heroicons/react/24/outline";

export default function History() {
  const [filter, setFilter] = useState("all");
  const [deployments, setDeployments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const historyFetchedRef = useRef(false);
  const historyFetchInProgressRef = useRef(false);

  useEffect(() => {
    // Prevent duplicate API calls (React StrictMode guard)
    if (historyFetchedRef.current || historyFetchInProgressRef.current) {
      return;
    }

    const fetchHistory = async () => {
      historyFetchInProgressRef.current = true;
      setLoading(true);
      setError(null);
      try {
        const history = await getDeploymentHistory();
        // Sort by timestamp descending (most recent first)
        const sorted = [...history].sort((a, b) => {
          const dateA = new Date(a.timestamp || 0);
          const dateB = new Date(b.timestamp || 0);
          return dateB - dateA; // Descending order (newest first)
        });
        setDeployments(sorted);
        historyFetchedRef.current = true;
      } catch (err) {
        setError(err.message || "Failed to load deployment history");
        historyFetchInProgressRef.current = false; // Reset on error to allow retry
      } finally {
        setLoading(false);
        historyFetchInProgressRef.current = false;
      }
    };

    fetchHistory();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateString;
    }
  };

  const formatProjectType = (type) => {
    if (!type) return "Unknown";
    const normalizedType = String(type).toUpperCase().trim();
    if (normalizedType === "STATIC" || normalizedType === "STATIC_WITH_API") return "Static Website";
    if (normalizedType === "SPRINGBOOT" || normalizedType === "SPRING_BOOT") return "Spring Boot API";
    return type;
  };

  // Memoized filtered deployments to ensure correct filtering
  const filtered = useMemo(() => {
    if (!deployments || deployments.length === 0) {
      return [];
    }

    if (filter === "all") {
      return deployments;
    }

    // Create a fresh filtered array (don't mutate)
    const filteredList = deployments.filter((deployment) => {
      if (!deployment || !deployment.deploymentType) {
        return false;
      }

      // Normalize the deployment type for comparison
      const deploymentType = String(deployment.deploymentType).toUpperCase().trim();

      if (filter === "Static Website") {
        // Only include STATIC or STATIC_WITH_API, explicitly exclude anything else
        const isStatic = deploymentType === "STATIC" || deploymentType === "STATIC_WITH_API";
        const isSpringBoot = deploymentType === "SPRINGBOOT" || deploymentType === "SPRING_BOOT";
        return isStatic && !isSpringBoot;
      }

      if (filter === "Spring Boot API") {
        // Only include SPRINGBOOT, explicitly exclude STATIC types
        const isSpringBoot = deploymentType === "SPRINGBOOT" || deploymentType === "SPRING_BOOT";
        const isStatic = deploymentType === "STATIC" || deploymentType === "STATIC_WITH_API";
        return isSpringBoot && !isStatic;
      }

      return false;
    });

    return filteredList;
  }, [deployments, filter]);

  return (
    <div className="min-h-screen px-6 py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-5xl mx-auto bg-white dark:bg-gray-800 p-10 rounded-2xl shadow-xl">
        
        {/* Title */}
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-6">
          Deployment History
        </h1>

        <p className="text-gray-600 dark:text-gray-400 mb-10">
          View all past deployments done through SAIL.
        </p>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <span className="ml-4 text-gray-600 dark:text-gray-400">Loading history...</span>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl flex items-center gap-3"
          >
            <ExclamationCircleIcon className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0" />
            <div>
              <p className="text-red-800 dark:text-red-200 font-semibold">Failed to load history</p>
              <p className="text-red-700 dark:text-red-300 text-sm">{error}</p>
            </div>
          </motion.div>
        )}

        {/* Filter */}
        {!loading && !error && (
          <div className="flex gap-4 mb-8">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2 rounded-xl transition ${
                filter === "all"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300"
              }`}
            >
              All
            </button>

            <button
              onClick={() => setFilter("Static Website")}
              className={`px-4 py-2 rounded-xl transition ${
                filter === "Static Website"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300"
              }`}
            >
              Static Websites
            </button>

            <button
              onClick={() => setFilter("Spring Boot API")}
              className={`px-4 py-2 rounded-xl transition ${
                filter === "Spring Boot API"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300"
              }`}
            >
              Spring Boot APIs
            </button>
          </div>
        )}

        {/* Table */}
        {!loading && !error && (
          <>
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-500 dark:text-gray-400 text-lg mb-4">
                  No deployments found
                </p>
                <p className="text-gray-400 dark:text-gray-500 text-sm">
                  {filter === "all"
                    ? "Upload and deploy your first project to see it here."
                    : `No ${filter.toLowerCase()} deployments found.`}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border dark:border-gray-700">
                <table className="min-w-full bg-white dark:bg-gray-800 text-left">
                  <thead className="bg-gray-100 dark:bg-gray-700">
                    <tr>
                      <th className="py-3 px-4 text-gray-700 dark:text-gray-300 font-semibold">Project</th>
                      <th className="py-3 px-4 text-gray-700 dark:text-gray-300 font-semibold">Type</th>
                      <th className="py-3 px-4 text-gray-700 dark:text-gray-300 font-semibold">Date</th>
                      <th className="py-3 px-4 text-gray-700 dark:text-gray-300 font-semibold">Status</th>
                      <th className="py-3 px-4 text-gray-700 dark:text-gray-300 font-semibold">URL</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filtered.map((d, index) => (
                      <motion.tr
                        key={d.projectId || index}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition"
                      >
                        <td className="py-3 px-4 text-gray-900 dark:text-gray-200 font-medium">
                          {d.fileName || "Unknown"}
                        </td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-300">
                          {formatProjectType(d.deploymentType)}
                        </td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-300">
                          {formatDate(d.timestamp)}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-medium ${
                              d.status === "SUCCESS"
                                ? "bg-green-100 text-green-700 dark:bg-green-700 dark:text-green-200"
                                : "bg-red-100 text-red-700 dark:bg-red-700 dark:text-red-200"
                            }`}
                          >
                            {d.status || "UNKNOWN"}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          {d.url && d.url !== "—" && d.status === "SUCCESS" ? (
                            <a
                              href={d.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 dark:text-blue-300 underline hover:text-blue-800 dark:hover:text-blue-200"
                            >
                              Open
                            </a>
                          ) : (
                            <span className="text-gray-400">—</span>
                          )}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
