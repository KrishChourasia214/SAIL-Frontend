/**
 * API Service for SAIL Backend Integration
 * 
 * This file handles all API calls to the SAIL backend.
 * Update the BASE_URL to match your backend server.
 */

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";

/**
 * Upload a ZIP file to the backend
 * @param {File} file - The ZIP file to upload
 * @returns {Promise<UploadResponse>} Upload response with projectId, fileName, sizeMB, status
 */
export const uploadFile = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${BASE_URL}/upload`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ status: "FAILED", errorMessage: "Upload failed" }));
    throw new Error(error.errorMessage || error.message || "Failed to upload file");
  }

  return response.json();
};

/**
 * Scan the uploaded project
 * @param {string} projectId - The project ID from upload response
 * @returns {Promise<ScanResult>} Scan result with project type and details
 */
export const scanProject = async (projectId) => {
  const response = await fetch(`${BASE_URL}/scan/${projectId}`, {
    method: "GET",
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ projectType: "ERROR" }));
    throw new Error(error.errorMessage || error.message || "Failed to scan project");
  }

  return response.json();
};

/**
 * Deploy a static website to AWS
 * @param {string} projectId - The project ID
 * @returns {Promise<DeployResult>} Deployment result with URLs and details
 */
export const deployStatic = async (projectId) => {
  const response = await fetch(`${BASE_URL}/deploy/static/${projectId}`, {
    method: "POST",
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ status: "FAILED", errorMessage: "Deployment failed" }));
    throw new Error(error.errorMessage || error.message || "Failed to deploy static website");
  }

  return response.json();
};

/**
 * Deploy a Spring Boot API to AWS
 * @param {string} projectId - The project ID
 * @returns {Promise<DeployResult>} Deployment result with URLs and details
 */
export const deploySpring = async (projectId) => {
  const response = await fetch(`${BASE_URL}/deploy/spring/${projectId}`, {
    method: "POST",
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ status: "FAILED", errorMessage: "Deployment failed" }));
    throw new Error(error.errorMessage || error.message || "Failed to deploy Spring Boot API");
  }

  return response.json();
};

/**
 * Get cost analysis for a deployment
 * @param {string} projectId - The project ID
 * @returns {Promise<CostResult>} Cost analysis data
 */
export const getCostAnalysis = async (projectId) => {
  const response = await fetch(`${BASE_URL}/cost/${projectId}`, {
    method: "GET",
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "Failed to fetch cost" }));
    throw new Error(error.errorMessage || error.message || "Failed to get cost analysis");
  }

  return response.json();
};

/**
 * Get deployment history
 * @returns {Promise<HistoryEntry[]>} List of deployment history entries
 */
export const getDeploymentHistory = async () => {
  const response = await fetch(`${BASE_URL}/history`, {
    method: "GET",
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "Failed to fetch history" }));
    throw new Error(error.errorMessage || error.message || "Failed to get deployment history");
  }

  return response.json();
};

