import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { CheckCircleIcon, XCircleIcon } from "@heroicons/react/24/solid";
import { useLocation, useNavigate } from "react-router-dom";
import { scanProject, deployStatic, deploySpring } from "../services/api";

export default function DeployStepper() {
  const navigate = useNavigate();
  const location = useLocation();

  // Project info from Upload Page
  const { projectId, fileName, sizeMB } = location.state || {};

  // Stepper states
  const steps = [
    { id: "extract", label: "Extracting project files" },
    { id: "scan", label: "Detecting architecture" },
    { id: "config", label: "Generating serverless config" },
    { id: "upload", label: "Uploading to AWS" },
    { id: "deploy", label: "Deploying serverless stack" },
    { id: "finalize", label: "Finalizing deployment" },
  ];

  const [currentStep, setCurrentStep] = useState(0);
  const [scanResult, setScanResult] = useState(null);
  const [deployResult, setDeployResult] = useState(null);
  const [error, setError] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Ref to track which projectId has been processed to prevent duplicate calls
  const processedProjectIdRef = useRef(null);
  const deploymentInProgressRef = useRef(false);

  useEffect(() => {
    // Guard: Don't run if no projectId, already processed this projectId, or already in progress
    if (!projectId || processedProjectIdRef.current === projectId || deploymentInProgressRef.current) {
      return;
    }

    const processDeployment = async () => {
      // Mark this projectId as processed and deployment as in progress
      processedProjectIdRef.current = projectId;
      deploymentInProgressRef.current = true;
      setIsProcessing(true);
      setError(null);

      try {
        // Step 1: Extract (simulated, already done during upload)
        await new Promise((resolve) => setTimeout(resolve, 800));
        setCurrentStep(1);

        // Step 2: Scan project
        await new Promise((resolve) => setTimeout(resolve, 500));
        const scan = await scanProject(projectId);
        setScanResult(scan);
        setCurrentStep(2);

        // Step 3: Generate config (simulated)
        await new Promise((resolve) => setTimeout(resolve, 600));
        setCurrentStep(3);

        // Step 4: Upload to AWS (simulated)
        await new Promise((resolve) => setTimeout(resolve, 800));
        setCurrentStep(4);

        // Step 5: Deploy based on project type
        await new Promise((resolve) => setTimeout(resolve, 500));
        let deploy;
        if (scan.projectType === "STATIC" || scan.projectType === "STATIC_WITH_API") {
          deploy = await deployStatic(projectId);
        } else if (scan.projectType === "SPRINGBOOT") {
          deploy = await deploySpring(projectId);
        } else {
          throw new Error(`Unsupported project type: ${scan.projectType}`);
        }
        setDeployResult(deploy);
        setCurrentStep(5);

        // Step 6: Finalize
        await new Promise((resolve) => setTimeout(resolve, 500));
        setCurrentStep(6);

        // Navigate to result page after a short delay
        setTimeout(() => {
          navigate("/deployment-result", {
            state: {
              projectId,
              fileName,
              projectType: scan.projectType,
              scanResult: scan,
              deployResult: deploy,
            },
          });
        }, 1000);
      } catch (err) {
        setError(err.message || "Deployment failed");
        setIsProcessing(false);
        deploymentInProgressRef.current = false;
      }
    };

    processDeployment();
    
    // Cleanup function to reset if component unmounts
    return () => {
      // Only reset if we haven't completed deployment
      if (deploymentInProgressRef.current) {
        deploymentInProgressRef.current = false;
      }
    };
  }, [projectId, navigate, fileName]);

  if (!projectId) {
    return (
      <div className="min-h-screen px-6 py-16 bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-700 dark:text-gray-300 mb-4">
            ❗ No project data found.
          </p>
          <button
            onClick={() => navigate("/upload")}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition"
          >
            Go to Upload
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-6 py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-10">
        
        <h1 className="text-3xl font-extrabold mb-2 text-gray-900 dark:text-white">
          Analyzing Your Project
        </h1>

        <p className="text-gray-600 dark:text-gray-300 mb-8">
          SAIL is preparing your project for serverless deployment.
        </p>

        {/* Project Details */}
        <div className="bg-indigo-50 dark:bg-gray-700 px-6 py-4 rounded-xl mb-10">
          <p className="text-gray-800 dark:text-white font-semibold">
            Project: <span className="text-blue-600">{fileName}</span>
          </p>
          {sizeMB && (
            <p className="text-gray-800 dark:text-white font-semibold">
              Size: <span className="text-blue-600">{sizeMB.toFixed(2)} MB</span>
            </p>
          )}
          {scanResult && (
            <p className="text-gray-800 dark:text-white font-semibold">
              Type: <span className="text-blue-600">{scanResult.projectType}</span>
            </p>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl flex items-center gap-3"
          >
            <XCircleIcon className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0" />
            <div>
              <p className="text-red-800 dark:text-red-200 font-semibold">Deployment Failed</p>
              <p className="text-red-700 dark:text-red-300 text-sm">{error}</p>
            </div>
          </motion.div>
        )}

        {/* Stepper */}
        <div className="space-y-6">
          {steps.map((step, index) => {
            const active = index === currentStep && !error;
            const completed = index < currentStep;
            const failed = error && index === currentStep;

            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`flex items-center gap-4 p-4 rounded-xl border transition ${
                  failed
                    ? "bg-red-100 dark:bg-red-900/30 border-red-600"
                    : completed
                    ? "bg-green-100 dark:bg-green-700 border-green-600"
                    : active
                    ? "bg-blue-100 dark:bg-blue-700 border-blue-600"
                    : "bg-gray-100 dark:bg-gray-800 border-gray-500"
                }`}
              >
                {/* Status Icon */}
                {failed ? (
                  <XCircleIcon className="h-7 w-7 text-red-600 dark:text-red-300" />
                ) : completed ? (
                  <CheckCircleIcon className="h-7 w-7 text-green-600 dark:text-green-300" />
                ) : active ? (
                  <motion.div
                    className="h-5 w-5 border-4 border-blue-600 dark:border-blue-300 border-t-transparent rounded-full animate-spin"
                  />
                ) : (
                  <div className="h-5 w-5 rounded-full bg-gray-400 dark:bg-gray-600" />
                )}

                {/* Step Text */}
                <p
                  className={`text-lg font-medium ${
                    failed
                      ? "text-red-700 dark:text-red-200"
                      : completed
                      ? "text-green-700 dark:text-green-200"
                      : active
                      ? "text-blue-700 dark:text-blue-200"
                      : "text-gray-700 dark:text-gray-300"
                  }`}
                >
                  {step.label}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 dark:text-gray-400 text-sm">
          {error ? (
            <div className="space-y-4">
              <p>Deployment encountered an error. Please try again.</p>
              <button
                onClick={() => navigate("/upload")}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Upload Again
              </button>
            </div>
          ) : (
            <p>Please wait while SAIL processes your project...</p>
          )}
        </div>
      </div>
    </div>
  );
}
