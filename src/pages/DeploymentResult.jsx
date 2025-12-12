import { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  Area,
  AreaChart,
} from "recharts";
import { getCostAnalysis } from "../services/api";
import { CheckCircleIcon, XCircleIcon } from "@heroicons/react/24/solid";

export default function DeploymentResult() {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    projectId,
    fileName,
    projectType,
    scanResult,
    deployResult,
  } = location.state || {};

  const [costData, setCostData] = useState(null);
  const [loadingCost, setLoadingCost] = useState(true);
  const [costError, setCostError] = useState(null);
  const [chartAnimated, setChartAnimated] = useState(false);
  const costFetchedRef = useRef(false);
  const costFetchInProgressRef = useRef(false);
  const processedProjectIdRef = useRef(null);

  useEffect(() => {
    // Prevent duplicate API calls (React StrictMode guard)
    if (!projectId || deployResult?.status !== "SUCCESS") {
      setLoadingCost(false);
      return;
    }

    // Check if we've already processed this projectId
    if (costFetchedRef.current && processedProjectIdRef.current === projectId) {
      return;
    }

    // Check if a fetch is already in progress
    if (costFetchInProgressRef.current) {
      return;
    }

    const fetchCost = async () => {
      costFetchInProgressRef.current = true;
      processedProjectIdRef.current = projectId;
      try {
        const cost = await getCostAnalysis(projectId);
        setCostData(cost);
        costFetchedRef.current = true;
      } catch (err) {
        setCostError(err.message || "Failed to load cost data");
        costFetchInProgressRef.current = false; // Reset on error to allow retry
        processedProjectIdRef.current = null; // Reset on error
      } finally {
        setLoadingCost(false);
        costFetchInProgressRef.current = false;
      }
    };

    fetchCost();
  }, [projectId, deployResult]);

  if (!fileName || !deployResult) {
    return (
      <div className="min-h-screen px-6 py-16 bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-700 dark:text-gray-300 mb-4">
            ❗ No deployment data found.
          </p>
          <button
            onClick={() => navigate("/upload")}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition"
          >
            Upload a Project
          </button>
        </div>
      </div>
    );
  }

  const isSuccess = deployResult.status === "SUCCESS";
  const deploymentType = deployResult.deploymentType || projectType;

  // Prepare cost comparison data
  const costComparisonData = costData
    ? [
        {
          name: "Traditional Hosting",
          cost: costData.total ? costData.total * 5 : 14.0, // Estimate traditional is 5x more
        },
        {
          name: "Serverless SAIL",
          cost: costData.total || 2.8,
        },
      ]
    : [
        { name: "Traditional Hosting", cost: 14.0 },
        { name: "Serverless SAIL", cost: 2.8 },
      ];

  // Daily cost data for Pay-As-You-Go chart (matching screenshot style)
  const dailyCostData = [
    { time: "Day 1", cost: 0.5 },
    { time: "Day 2", cost: 2.8 },
    { time: "Day 3", cost: 1.2 },
    { time: "Day 4", cost: 3.5 },
    { time: "Day 5", cost: 2.1 },
    { time: "Day 6", cost: 1.8 },
    { time: "Day 7", cost: 4.2 },
    { time: "Day 8", cost: 2.5 },
    { time: "Day 9", cost: 1.9 },
    { time: "Day 10", cost: 3.1 },
    { time: "Day 11", cost: 2.3 },
    { time: "Day 12", cost: 1.5 },
    { time: "Day 13", cost: 2.7 },
    { time: "Day 14", cost: 1.4 },
  ];

  // Trigger chart animation when component mounts (user comes to this page)
  useEffect(() => {
    if (isSuccess) {
      setChartAnimated(false);
      // Small delay to ensure chart is rendered
      const timer = setTimeout(() => {
        setChartAnimated(true);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isSuccess]);

  return (
    <div className="min-h-screen px-6 py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-5xl mx-auto bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-10 space-y-12">
        
        {/* Title with Status */}
        <div className="flex items-center gap-4">
          {isSuccess ? (
            <>
              <CheckCircleIcon className="h-10 w-10 text-green-500" />
              <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
                Deployment Successful 🚀
              </h1>
            </>
          ) : (
            <>
              <XCircleIcon className="h-10 w-10 text-red-500" />
              <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
                Deployment Failed ❌
              </h1>
            </>
          )}
        </div>

        {/* Error Message */}
        {!isSuccess && deployResult.errorMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl"
          >
            <p className="text-red-800 dark:text-red-200 font-semibold mb-2">Error Details:</p>
            <p className="text-red-700 dark:text-red-300 text-sm">{deployResult.errorMessage}</p>
          </motion.div>
        )}

        {/* URL Box */}
        {isSuccess && (deployResult.url || deployResult.apiUrl) && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-indigo-50 dark:bg-gray-700 p-6 rounded-xl"
          >
            {/* Static Website URL */}
            {deployResult.url && (deploymentType === "STATIC" || deploymentType === "STATIC_WITH_API") && (
              <>
                <p className="font-semibold text-gray-900 dark:text-white mb-2">Live URL:</p>
                <a
                  href={deployResult.url}
                  className="text-blue-600 dark:text-blue-300 text-lg font-bold underline break-all hover:text-blue-800 dark:hover:text-blue-200 transition"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {deployResult.url}
                </a>
              </>
            )}

            {/* Spring Boot API Gateway URL */}
            {deployResult.apiUrl && deploymentType === "SPRINGBOOT" && (
              <>
                <p className="font-semibold text-gray-900 dark:text-white mb-2">API Gateway URL:</p>
                <a
                  href={deployResult.apiUrl}
                  className="text-blue-600 dark:text-blue-300 text-lg font-bold underline break-all hover:text-blue-800 dark:hover:text-blue-200 transition"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {deployResult.apiUrl}
                </a>
              </>
            )}

            {/* Static with API - show both URLs */}
            {deployResult.url && deployResult.apiUrl && deploymentType === "STATIC_WITH_API" && (
              <div className="mt-4">
                <p className="font-semibold text-gray-900 dark:text-white mb-2">API Gateway URL:</p>
                <a
                  href={deployResult.apiUrl}
                  className="text-blue-600 dark:text-blue-300 text-lg font-bold underline break-all hover:text-blue-800 dark:hover:text-blue-200 transition"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {deployResult.apiUrl}
                </a>
              </div>
            )}
          </motion.div>
        )}

        {/* Spring Boot Endpoints - Try It Section */}
        {isSuccess && 
         deploymentType === "SPRINGBOOT" && 
         deployResult.apiUrl && 
         scanResult?.endpoints && 
         scanResult.endpoints.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-100 dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">API Endpoints</h3>
                <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-xs font-medium rounded">
                  {scanResult.endpoints.length} endpoints
                </span>
              </div>
              <button
                onClick={() => navigate("/api-test", {
                  state: {
                    apiUrl: deployResult.apiUrl,
                    endpoints: scanResult.endpoints,
                    projectId,
                    fileName,
                  }
                })}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Open API Tester
              </button>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Quick test GET endpoints in browser, or use the API Tester for full CRUD operations
            </p>
            <div className="flex flex-wrap gap-3">
              {scanResult.endpoints.map((endpoint, index) => {
                // Clean endpoint - remove path variables for GET requests
                const cleanEndpoint = endpoint.replace(/\{[^}]+\}/g, '1'); // Replace {id} with 1 for testing
                const fullUrl = `${deployResult.apiUrl}${cleanEndpoint}`;
                
                return (
                  <a
                    key={index}
                    href={fullUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition shadow-sm hover:shadow-md"
                  >
                    <span className="text-sm">{endpoint}</span>
                    <svg 
                      className="w-4 h-4" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" 
                      />
                    </svg>
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* 3-column metadata */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Project Type */}
          <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded-xl">
            <p className="text-gray-500 dark:text-gray-400 mb-2">Project Type</p>
            <p className="text-xl font-semibold text-gray-900 dark:text-white">
              {deploymentType === "STATIC" || deploymentType === "STATIC_WITH_API"
                ? "Static Website"
                : deploymentType === "SPRINGBOOT"
                ? "Spring Boot API"
                : deploymentType}
            </p>
          </div>

          {/* Bucket/Lambda Name */}
          <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded-xl">
            <p className="text-gray-500 dark:text-gray-400 mb-2">
              {deployResult.bucket ? "S3 Bucket" : deployResult.lambdaName ? "Lambda Function" : "Resource"}
            </p>
            <p className="text-xl font-semibold text-gray-900 dark:text-white break-all">
              {deployResult.bucket || deployResult.lambdaName || "N/A"}
            </p>
          </div>

          {/* AWS Region */}
          <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded-xl">
            <p className="text-gray-500 dark:text-gray-400 mb-2">AWS Region</p>
            <p className="text-xl font-semibold text-gray-900 dark:text-white">
              {deployResult.region || "ap-south-1 (Mumbai)"}
            </p>
          </div>
        </div>

        {/* Scan Result Details */}
        {scanResult && (
          <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-xl">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Project Details</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              {scanResult.entryFile && (
                <div>
                  <span className="text-gray-500 dark:text-gray-400">Entry File: </span>
                  <span className="text-gray-900 dark:text-white font-medium">{scanResult.entryFile}</span>
                </div>
              )}
              {scanResult.mainClass && (
                <div>
                  <span className="text-gray-500 dark:text-gray-400">Main Class: </span>
                  <span className="text-gray-900 dark:text-white font-medium">{scanResult.mainClass}</span>
                </div>
              )}
              {scanResult.htmlFiles !== null && scanResult.htmlFiles !== undefined && (
                <div>
                  <span className="text-gray-500 dark:text-gray-400">HTML Files: </span>
                  <span className="text-gray-900 dark:text-white font-medium">{scanResult.htmlFiles}</span>
                </div>
              )}
              {scanResult.jsFiles !== null && scanResult.jsFiles !== undefined && (
                <div>
                  <span className="text-gray-500 dark:text-gray-400">JS Files: </span>
                  <span className="text-gray-900 dark:text-white font-medium">{scanResult.jsFiles}</span>
                </div>
              )}
              {scanResult.cssFiles !== null && scanResult.cssFiles !== undefined && (
                <div>
                  <span className="text-gray-500 dark:text-gray-400">CSS Files: </span>
                  <span className="text-gray-900 dark:text-white font-medium">{scanResult.cssFiles}</span>
                </div>
              )}
              {scanResult.endpoints && scanResult.endpoints.length > 0 && (
                <div className="md:col-span-2">
                  <span className="text-gray-500 dark:text-gray-400">Endpoints: </span>
                  <span className="text-gray-900 dark:text-white font-medium">
                    {scanResult.endpoints.join(", ")}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Charts Section - Only show if deployment was successful */}
        {isSuccess && (
          <div className="grid md:grid-cols-2 gap-12">
            {/* Cost Comparison Chart */}
            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-xl">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                Cost Comparison (Monthly Estimate)
              </h3>
              {loadingCost ? (
                <div className="h-[260px] flex items-center justify-center">
                  <div className="h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
                </div>
              ) : costError ? (
                <div className="h-[260px] flex items-center justify-center text-red-600 dark:text-red-400">
                  <p>{costError}</p>
                </div>
              ) : (
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={costComparisonData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="cost" fill="#6366f1" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
              {costData && (
                <div className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                  <p>Lambda: ${costData.lambdaCost?.toFixed(4) || "0.0000"}</p>
                  <p>API Gateway: ${costData.apiGatewayCost?.toFixed(4) || "0.0000"}</p>
                  <p>S3: ${costData.s3Cost?.toFixed(4) || "0.0000"}</p>
                  <p className="font-semibold text-gray-900 dark:text-white mt-2">
                    Total: ${costData.total?.toFixed(4) || "0.0000"} / month
                  </p>
                </div>
              )}
            </div>

            {/* Daily Cost Chart - Pay As You Go */}
            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-xl">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                Daily Cost (Pay-As-You-Go)
              </h3>
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={dailyCostData}>
                  <defs>
                    <linearGradient id="costGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#fbbf24" stopOpacity={0.1} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    dataKey="time" 
                    stroke="#6b7280"
                    style={{ fontSize: "12px" }}
                  />
                  <YAxis 
                    label={{ value: "Daily Cost", angle: -90, position: "insideLeft" }}
                    stroke="#6b7280"
                    style={{ fontSize: "12px" }}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: "rgba(255, 255, 255, 0.95)",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                  />
                  <Area
                    type="basis"
                    dataKey="cost"
                    stroke="#f59e0b"
                    strokeWidth={3}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="url(#costGradient)"
                    isAnimationActive={chartAnimated}
                    animationDuration={2000}
                    animationEasing="ease-out"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            onClick={() => navigate("/history")}
            className="flex-1 py-4 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-medium rounded-xl hover:bg-gray-300 dark:hover:bg-gray-600 transition"
          >
            View History
          </button>
          {isSuccess && (
            <button
              onClick={() => navigate("/upload")}
              className="flex-1 py-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition"
            >
              Deploy Another Project
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
