import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SailLogo from "./SailLogo";

export default function SailRequestFlow() {
  const containerRef = useRef(null);
  const serviceARef = useRef(null);
  const serviceBRef = useRef(null);
  const serviceCRef = useRef(null);
  const [services, setServices] = useState([
    { id: "A", requests: 0, cost: 0, isActive: true },
    { id: "B", requests: 0, cost: 0, isActive: false, isIdle: true },
    { id: "C", requests: 0, cost: 0, isActive: true },
  ]);

  const [incomingArrows, setIncomingArrows] = useState([]);
  const [outgoingArrows, setOutgoingArrows] = useState([]);
  const [costBubbles, setCostBubbles] = useState([]);
  const [idleZzz, setIdleZzz] = useState(false);

  const costPerRequest = 0.00001;

  useEffect(() => {
    const interval = setInterval(() => {
      setServices((prev) => {
        return prev.map((service) => {
          if (service.isIdle) {
            // Service B - show zzz on logo periodically
            setIdleZzz(true);
            setTimeout(() => setIdleZzz(false), 2000);
            return { ...service, requests: 0, cost: 0 };
          }

          const newRequests = service.requests + Math.floor(Math.random() * 3) + 1;
          const newCost = newRequests * costPerRequest;

          // Create incoming arrow
          if (service.isActive) {
            const arrowId = `incoming-${Date.now()}-${service.id}`;
            setIncomingArrows((arrows) => [
              ...arrows,
              { id: arrowId, serviceId: service.id, startTime: Date.now() },
            ]);

            // Create cost bubble after arrow reaches logo
            setTimeout(() => {
              setCostBubbles((bubbles) => [
                ...bubbles,
                {
                  id: `cost-${Date.now()}-${service.id}`,
                  serviceId: service.id,
                  cost: newCost,
                  requests: newRequests,
                },
              ]);

              // Remove cost bubble after it fades
              setTimeout(() => {
                setCostBubbles((bubbles) =>
                  bubbles.filter((b) => b.id !== `cost-${Date.now()}-${service.id}`)
                );
              }, 2000);
            }, 1200); // Increased delay to match slower arrow

            // Create outgoing arrow after processing
            setTimeout(() => {
              const outgoingId = `outgoing-${Date.now()}-${service.id}`;
              setOutgoingArrows((arrows) => [
                ...arrows,
                { id: outgoingId, serviceId: service.id, startTime: Date.now() },
              ]);
            }, 1400); // Increased delay
          }

          return {
            ...service,
            requests: newRequests,
            cost: newCost,
          };
        });
      });
    }, 3000);

    // Clean up arrows
    const cleanupInterval = setInterval(() => {
      const now = Date.now();
      setIncomingArrows((arrows) =>
        arrows.filter((arrow) => now - arrow.startTime < 4000)
      );
      setOutgoingArrows((arrows) =>
        arrows.filter((arrow) => now - arrow.startTime < 4000)
      );
    }, 500);

    return () => {
      clearInterval(interval);
      clearInterval(cleanupInterval);
    };
  }, []);

  const formatCost = (cost) => {
    if (cost === 0) return "$0";
    return `$${cost.toFixed(8)}`;
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto" ref={containerRef}>
      <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 overflow-visible">
        
        {/* Service A Row */}
        <div ref={serviceARef} className="relative flex items-center justify-between mb-6 h-20">
          {/* Service A Label - Left */}
          <div className="flex-shrink-0 w-28" id="service-a-label">
            <div className="text-sm font-semibold text-gray-900 dark:text-white">
              Service A
            </div>
          </div>

          {/* SAIL Logo in Center */}
          <div className="flex-1 flex items-center justify-center relative h-full mx-4" id="service-a-logo">
            <div className="relative">
              <motion.div
                animate={{
                  scale: [1, 1.02, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <SailLogo className="w-20 h-20" />
              </motion.div>

              {/* Cost Bubbles - Pop up directly above logo, closer */}
              <AnimatePresence>
                {costBubbles
                  .filter((b) => b.serviceId === "A")
                  .map((bubble) => (
                    <motion.div
                      key={bubble.id}
                      initial={{
                        y: 0,
                        scale: 0,
                        opacity: 0,
                      }}
                      animate={{
                        y: -20,
                        scale: [0, 1.2, 1],
                        opacity: [0, 1, 1, 0],
                      }}
                      exit={{
                        scale: 0,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 2,
                        ease: "easeOut",
                      }}
                      className="absolute top-0 left-1/2 -translate-x-1/2 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg whitespace-nowrap z-30"
                      style={{
                        backgroundColor: "#10b981",
                        border: "none",
                      }}
                    >
                      +{formatCost(bubble.cost)}
                    </motion.div>
                  ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Cost and Request - Right */}
          <div className="flex-shrink-0 w-40 text-right" id="service-a-cost">
            <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">
              <AnimatePresence mode="wait">
                <motion.span
                  key={services[0].requests}
                  initial={{ scale: 1.2, color: "#3b82f6" }}
                  animate={{ scale: 1, color: "inherit" }}
                  exit={{ scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                >
                  {services[0].requests} requests
                </motion.span>
              </AnimatePresence>
            </div>
            <div className="text-xs font-semibold text-gray-900 dark:text-white">
              Cost:{" "}
              <AnimatePresence mode="wait">
                <motion.span
                  key={services[0].cost}
                  initial={{ scale: 1.2, color: "#10b981" }}
                  animate={{ scale: 1, color: "inherit" }}
                  exit={{ scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                >
                  {formatCost(services[0].cost)}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Service B Row - Idle */}
        <div ref={serviceBRef} className="relative flex items-center justify-between mb-6 h-20">
          {/* Service B Label - Left */}
          <div className="flex-shrink-0 w-28">
            <div className="text-sm font-semibold text-gray-900 dark:text-white">
              Service B
            </div>
            <div className="text-xs text-gray-500">(idle)</div>
          </div>

          {/* SAIL Logo in Center with Zzz */}
          <div className="flex-1 flex items-center justify-center relative h-full mx-4">
            <div className="relative">
              <SailLogo className="w-20 h-20" />
              
              {/* Zzz icon for Service B */}
              <AnimatePresence>
                {idleZzz && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0 }}
                    className="absolute -top-6 left-1/2 -translate-x-1/2 text-blue-500 text-lg font-bold z-20"
                  >
                    Zz
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Cost and Request - Right */}
          <div className="flex-shrink-0 w-40 text-right">
            <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">
              0 requests
            </div>
            <div className="text-xs font-semibold text-gray-900 dark:text-white">
              Cost: $0
            </div>
          </div>
        </div>

        {/* Service C Row */}
        <div ref={serviceCRef} className="relative flex items-center justify-between h-20">
          {/* Service C Label - Left */}
          <div className="flex-shrink-0 w-28" id="service-c-label">
            <div className="text-sm font-semibold text-gray-900 dark:text-white">
              Service C
            </div>
          </div>

          {/* SAIL Logo in Center */}
          <div className="flex-1 flex items-center justify-center relative h-full mx-4" id="service-c-logo">
            <div className="relative">
              <motion.div
                animate={{
                  scale: [1, 1.02, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <SailLogo className="w-20 h-20" />
              </motion.div>

              {/* Cost Bubbles - Pop up directly above logo, closer */}
              <AnimatePresence>
                {costBubbles
                  .filter((b) => b.serviceId === "C")
                  .map((bubble) => (
                    <motion.div
                      key={bubble.id}
                      initial={{
                        y: 0,
                        scale: 0,
                        opacity: 0,
                      }}
                      animate={{
                        y: -20,
                        scale: [0, 1.2, 1],
                        opacity: [0, 1, 1, 0],
                      }}
                      exit={{
                        scale: 0,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 2,
                        ease: "easeOut",
                      }}
                      className="absolute top-0 left-1/2 -translate-x-1/2 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg whitespace-nowrap z-30"
                      style={{
                        backgroundColor: "#10b981",
                        border: "none",
                      }}
                    >
                      +{formatCost(bubble.cost)}
                    </motion.div>
                  ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Cost and Request - Right */}
          <div className="flex-shrink-0 w-40 text-right" id="service-c-cost">
            <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">
              <AnimatePresence mode="wait">
                <motion.span
                  key={services[2].requests}
                  initial={{ scale: 1.2, color: "#3b82f6" }}
                  animate={{ scale: 1, color: "inherit" }}
                  exit={{ scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                >
                  {services[2].requests} requests
                </motion.span>
              </AnimatePresence>
            </div>
            <div className="text-xs font-semibold text-gray-900 dark:text-white">
              Cost:{" "}
              <AnimatePresence mode="wait">
                <motion.span
                  key={services[2].cost}
                  initial={{ scale: 1.2, color: "#10b981" }}
                  animate={{ scale: 1, color: "inherit" }}
                  exit={{ scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                >
                  {formatCost(services[2].cost)}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Incoming Arrows (from service to logo) - Service A and C */}
        <AnimatePresence>
          {incomingArrows.map((arrow) => {
            const service = services.find((s) => s.id === arrow.serviceId);
            if (!service || service.isIdle) return null;

            // Calculate vertical position based on row
            // Row height: h-20 (80px), margin: mb-6 (24px), padding: p-6 (24px)
            // Service A: 24px (padding) + 40px (half of 80px) = 64px
            // Service B: 64px + 80px + 24px = 168px
            // Service C: 168px + 80px + 24px = 272px
            const rowPositions = {
              A: "64px",  // 24px padding + 40px (half row height)
              B: "168px", // A + 80px row + 24px margin
              C: "272px", // B + 80px row + 24px margin
            };
            
            const verticalPos = rowPositions[service.id] || "64px";
            // Start after label (w-28 = 112px), end at center (50%)
            const startX = "112px"; // End of service label
            const endX = "50%";     // Center where logo is

            return (
              <motion.div
                key={arrow.id}
                initial={{
                  left: startX,
                  top: verticalPos,
                  opacity: 0,
                }}
                animate={{
                  left: endX,
                  top: verticalPos,
                  opacity: [0, 1, 1, 0],
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 1.5,
                  ease: "easeInOut",
                }}
                className="absolute z-10"
                style={{
                  transform: "translate(-50%, -50%)",
                }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-blue-500"
                >
                  <path
                    d="M13 7L18 12L13 17M6 7L11 12L6 17"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Outgoing Arrows (from logo to cost/request) - Service A and C */}
        <AnimatePresence>
          {outgoingArrows.map((arrow) => {
            const service = services.find((s) => s.id === arrow.serviceId);
            if (!service || service.isIdle) return null;

            // Calculate vertical position based on row (same as incoming)
            const rowPositions = {
              A: "64px",
              B: "168px",
              C: "272px",
            };
            
            const verticalPos = rowPositions[service.id] || "64px";
            // Start at center (logo), end before cost area (w-40 = 160px from right)
            const startX = "50%";           // Center where logo is
            const endX = "calc(100% - 80px)"; // Start of cost area (160px / 2 = 80px from right edge)

            return (
              <motion.div
                key={arrow.id}
                initial={{
                  left: startX,
                  top: verticalPos,
                  opacity: 0,
                }}
                animate={{
                  left: endX,
                  top: verticalPos,
                  opacity: [0, 1, 1, 0],
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 1.5,
                  ease: "easeInOut",
                }}
                className="absolute z-10"
                style={{
                  transform: "translate(-50%, -50%)",
                }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-green-500"
                >
                  <path
                    d="M13 7L18 12L13 17M6 7L11 12L6 17"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
