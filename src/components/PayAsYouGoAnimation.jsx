import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PayAsYouGoAnimation() {
  const [services, setServices] = useState([
    { id: "A", requests: 0, cost: 0, isActive: true },
    { id: "B", requests: 0, cost: 0, isActive: false, isIdle: true },
    { id: "C", requests: 0, cost: 0, isActive: true },
  ]);

  const [totalCost, setTotalCost] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);

  // Cost per request (in dollars)
  const costPerRequest = 0.00001;

  useEffect(() => {
    if (!isAnimating) return;

    const interval = setInterval(() => {
      setServices((prev) => {
        const updated = prev.map((service) => {
          if (service.isIdle) {
            // Service B stays idle
            return { ...service, requests: 0, cost: 0 };
          }

          // Services A and C get random requests
          const newRequests = service.requests + Math.floor(Math.random() * 5) + 1;
          const newCost = newRequests * costPerRequest;
          return {
            ...service,
            requests: newRequests,
            cost: newCost,
          };
        });

        // Calculate total cost
        const total = updated.reduce((sum, s) => sum + s.cost, 0);
        setTotalCost(total);

        return updated;
      });
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, [isAnimating]);

  const formatCost = (cost) => {
    if (cost === 0) return "$0";
    return `$${cost.toFixed(8)}`;
  };

  const formatTotalCost = (cost) => {
    if (cost === 0) return "$0";
    return `$${cost.toFixed(8)}`;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="mb-6">
        <div className="inline-block bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded mb-4">
          Example
        </div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            3 services cost:{" "}
            <span className="line-through text-gray-400">
              {formatTotalCost(totalCost)}
            </span>{" "}
            <span className="text-green-600 font-bold">$0</span>
          </h3>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Included in Hobby Plan,{" "}
          <a href="#" className="text-blue-600 underline">
            Learn More
          </a>
        </p>
      </div>

      {/* Services */}
      <div className="space-y-6 mb-6">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.2 }}
            className="flex items-center gap-4"
          >
            {/* Service Icon */}
            <div className="relative">
              <motion.div
                className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold text-white ${
                  service.isIdle
                    ? "bg-gray-400 dark:bg-gray-600"
                    : "bg-gradient-to-br from-blue-500 to-indigo-600"
                }`}
                animate={
                  service.isActive && !service.isIdle
                    ? {
                        scale: [1, 1.1, 1],
                        boxShadow: [
                          "0 0 0px rgba(59, 130, 246, 0)",
                          "0 0 20px rgba(59, 130, 246, 0.5)",
                          "0 0 0px rgba(59, 130, 246, 0)",
                        ],
                      }
                    : {}
                }
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {service.id}
              </motion.div>

              {/* Idle indicator */}
              {service.isIdle && (
                <motion.div
                  className="absolute -top-2 -right-2 text-blue-500 text-xs font-bold"
                  animate={{
                    y: [0, -5, 0],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <span className="inline-block">Z</span>
                  <motion.span
                    className="inline-block"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: 0.2,
                    }}
                  >
                    z
                  </motion.span>
                </motion.div>
              )}

              {/* Request arrows - animated */}
              {service.isActive && !service.isIdle && (
                <>
                  {[...Array(2)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute -left-8"
                      animate={{
                        x: [-15, 5, -15],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.3,
                      }}
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="text-blue-500"
                      >
                        <path
                          d="M13 7L18 12L13 17M6 7L11 12L6 17"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </motion.div>
                  ))}
                </>
              )}
            </div>

            {/* Service Info */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold text-gray-900 dark:text-white">
                  Service {service.id}
                </span>
                {service.isIdle && (
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    (idle)
                  </span>
                )}
              </div>
              <div className="flex items-center gap-4 text-sm">
                <span className="text-gray-600 dark:text-gray-400">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={service.requests}
                      initial={{ scale: 1.2, color: "#3b82f6" }}
                      animate={{ scale: 1, color: "inherit" }}
                      exit={{ scale: 0.8 }}
                      transition={{ duration: 0.3 }}
                    >
                      {service.requests} requests
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span className="text-gray-900 dark:text-white font-medium">
                  Cost:{" "}
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={service.cost}
                      initial={{ scale: 1.2, color: "#10b981" }}
                      animate={{ scale: 1, color: "inherit" }}
                      exit={{ scale: 0.8 }}
                      transition={{ duration: 0.3 }}
                    >
                      {formatCost(service.cost)}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Idle Cost Highlight */}
      <div className="flex items-start gap-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <div className="flex-1">
          <div className="flex items-baseline gap-2 mb-2">
            <motion.span
              className="text-6xl font-bold text-gray-900 dark:text-white"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              0
            </motion.span>
            <span className="text-xl font-semibold text-gray-700 dark:text-gray-300">
              idle cost.
            </span>
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
            Deploy projects free until they grow. We only charge for{" "}
            <a href="#" className="text-blue-600 underline">
              usage
            </a>
            , never for{" "}
            <a href="#" className="text-blue-600 underline">
              idle time
            </a>
            .
          </p>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">
            <a href="#" className="text-yellow-500 font-semibold underline">
              Generous Hobby plan
            </a>{" "}
            lets you explore side projects and bold ideas online.
          </p>
        </div>
      </div>
    </div>
  );
}

