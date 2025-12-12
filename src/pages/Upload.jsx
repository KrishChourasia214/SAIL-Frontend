import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { uploadFile } from "../services/api";
import { ExclamationCircleIcon } from "@heroicons/react/24/outline";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleFile = (selectedFile) => {
    if (!selectedFile) return;

    if (selectedFile.type !== "application/zip" && !selectedFile.name.endsWith(".zip")) {
      setError("Only .zip files are allowed");
      return;
    }

    // Check file size (500MB limit based on backend config)
    const maxSize = 500 * 1024 * 1024; // 500MB
    if (selectedFile.size > maxSize) {
      setError("File size exceeds 500MB limit");
      return;
    }

    setFile(selectedFile);
    setError(null);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFile(droppedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setError(null);

    try {
      const response = await uploadFile(file);
      
      // Navigate to deploy stepper with project info
      navigate("/deploy", {
        state: {
          projectId: response.projectId,
          fileName: response.fileName,
          sizeMB: response.sizeMB,
          status: response.status,
        },
      });
    } catch (err) {
      setError(err.message || "Failed to upload file. Please try again.");
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen px-6 py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-10">
        
        <h1 className="text-3xl font-extrabold mb-6 text-gray-900 dark:text-white">
          Upload Your Project
        </h1>

        <p className="text-gray-600 dark:text-gray-300 mb-8">
          Upload your project as a <strong>.zip</strong> file.  
          SAIL will analyze its structure and determine whether it is a static website or a Spring Boot API.
        </p>

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl flex items-center gap-3"
          >
            <ExclamationCircleIcon className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0" />
            <p className="text-red-800 dark:text-red-200 text-sm">{error}</p>
          </motion.div>
        )}

        {/* Upload Dropzone */}
        <motion.div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-xl py-20 text-center transition ${
            dragActive
              ? "border-blue-600 bg-blue-50 dark:bg-gray-700"
              : "border-gray-300 dark:border-gray-600"
          } ${uploading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
        >
          <input
            type="file"
            accept=".zip"
            className="hidden"
            id="file-input"
            disabled={uploading}
            onChange={(e) => handleFile(e.target.files[0])}
          />

          <label htmlFor="file-input" className={`${uploading ? "cursor-not-allowed" : "cursor-pointer"}`}>
            <div className="text-lg text-gray-700 dark:text-gray-200">
              {uploading ? (
                <div className="flex flex-col items-center gap-3">
                  <div className="h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
                  <span>Uploading...</span>
                </div>
              ) : file ? (
                <>
                  <strong>{file.name}</strong>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                    {(file.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </>
              ) : (
                "Drag & Drop your .zip file here or Click to Upload"
              )}
            </div>
          </label>
        </motion.div>

        {/* File Info */}
        {file && !uploading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 p-4 rounded-lg bg-indigo-50 dark:bg-gray-700"
          >
            <p className="font-medium text-gray-900 dark:text-white mb-2">
              Selected File:
            </p>
            <p className="text-blue-600 dark:text-blue-300 font-semibold">
              {file.name} ({(file.size / (1024 * 1024)).toFixed(2)} MB)
            </p>
          </motion.div>
        )}

        {/* Upload Button */}
        {file && !uploading && (
          <button
            onClick={handleUpload}
            className="mt-10 w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl text-lg font-medium transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Upload & Analyze Project
          </button>
        )}
      </div>
    </div>
  );
}
