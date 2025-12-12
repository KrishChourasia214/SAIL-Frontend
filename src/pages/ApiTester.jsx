import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  PlayIcon, 
  ArrowPathIcon,
  CheckCircleIcon,
  XCircleIcon,
  DocumentDuplicateIcon
} from "@heroicons/react/24/outline";

export default function ApiTester() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get data from navigation state
  const { apiUrl, endpoints, projectId, fileName } = location.state || {};

  const [selectedMethod, setSelectedMethod] = useState("GET");
  const [selectedEndpoint, setSelectedEndpoint] = useState("");
  const [requestBody, setRequestBody] = useState("");
  const [headers, setHeaders] = useState([{ key: "Content-Type", value: "application/json" }]);
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null); // Can be string or {type, message, details, solution}

  // Set default endpoint if available
  useEffect(() => {
    if (endpoints && endpoints.length > 0 && !selectedEndpoint) {
      // Prefer GET endpoints first, or first endpoint
      const getEndpoint = endpoints.find(ep => !ep.includes("{"));
      setSelectedEndpoint(getEndpoint || endpoints[0]);
    }
  }, [endpoints, selectedEndpoint]);

  // Build full URL
  const buildFullUrl = () => {
    if (!apiUrl) return "";
    
    let endpoint = selectedEndpoint || "";
    // Replace path variables with example values
    endpoint = endpoint.replace(/\{id\}/g, "1");
    endpoint = endpoint.replace(/\{([^}]+)\}/g, "1"); // Replace any {variable} with 1
    
    // Remove leading slash if endpoint has it, or add if missing
    if (endpoint.startsWith("/")) {
      return `${apiUrl}${endpoint}`;
    }
    return `${apiUrl}/${endpoint}`;
  };

  const addHeader = () => {
    setHeaders([...headers, { key: "", value: "" }]);
  };

  const removeHeader = (index) => {
    setHeaders(headers.filter((_, i) => i !== index));
  };

  const updateHeader = (index, field, value) => {
    const updated = [...headers];
    updated[index][field] = value;
    setHeaders(updated);
  };

  const sendRequest = async () => {
    if (!apiUrl) {
      setError("API URL is missing");
      return;
    }

    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const url = buildFullUrl();
      const requestHeaders = {};
      
      // Build headers object
      headers.forEach(header => {
        if (header.key && header.value) {
          requestHeaders[header.key] = header.value;
        }
      });

      // Default Content-Type for POST/PUT if not set
      if ((selectedMethod === "POST" || selectedMethod === "PUT") && !requestHeaders["Content-Type"]) {
        requestHeaders["Content-Type"] = "application/json";
      }

      const options = {
        method: selectedMethod,
        headers: requestHeaders,
      };

      // Add body for POST, PUT, PATCH
      if (["POST", "PUT", "PATCH"].includes(selectedMethod)) {
        if (requestBody.trim()) {
          try {
            // Validate JSON
            JSON.parse(requestBody);
            options.body = requestBody;
          } catch (e) {
            setError("Invalid JSON in request body");
            setLoading(false);
            return;
          }
        } else {
          setError("Request body is required for POST/PUT/PATCH requests");
          setLoading(false);
          return;
        }
      }

      const startTime = Date.now();
      const fetchResponse = await fetch(url, options);
      const endTime = Date.now();
      const responseTime = endTime - startTime;

      let responseData;
      const contentType = fetchResponse.headers.get("content-type");
      
      if (contentType && contentType.includes("application/json")) {
        responseData = await fetchResponse.json();
      } else {
        responseData = await fetchResponse.text();
      }

      setResponse({
        status: fetchResponse.status,
        statusText: fetchResponse.statusText,
        headers: Object.fromEntries(fetchResponse.headers.entries()),
        data: responseData,
        responseTime,
      });
    } catch (err) {
      setError(err.message || "Failed to send request");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  const formatJson = (obj) => {
    try {
      return JSON.stringify(obj, null, 2);
    } catch {
      return String(obj);
    }
  };

  if (!apiUrl) {
    return (
      <div className="min-h-screen px-6 py-16 bg-gray-900 flex items-center justify-center">
        <div className="text-center max-w-md">
          <p className="text-xl text-gray-300 mb-4">
            ❗ No API URL found.
          </p>
          <p className="text-gray-400 mb-6">
            Please navigate from a successful Spring Boot deployment to access the API tester.
          </p>
          <button
            onClick={() => navigate("/history")}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition"
          >
            View History
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 py-8 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className="text-gray-400 hover:text-white mb-4 transition"
          >
            ← Back
          </button>
          <h1 className="text-3xl font-extrabold text-white mb-2">API Tester</h1>
          <p className="text-gray-400">
            Test your Spring Boot API endpoints with different HTTP methods
          </p>
          {fileName && (
            <p className="text-sm text-gray-500 mt-1">Project: {fileName}</p>
          )}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Request Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gray-800 rounded-xl p-6 border border-gray-700"
          >
            <h2 className="text-xl font-semibold text-white mb-6">Request</h2>

            {/* Method and URL */}
            <div className="space-y-4 mb-6">
              <div className="flex gap-3">
                <select
                  value={selectedMethod}
                  onChange={(e) => setSelectedMethod(e.target.value)}
                  className="px-4 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
                >
                  <option value="GET">GET</option>
                  <option value="POST">POST</option>
                  <option value="PUT">PUT</option>
                  <option value="PATCH">PATCH</option>
                  <option value="DELETE">DELETE</option>
                </select>

                {endpoints && endpoints.length > 0 && (
                  <select
                    value={selectedEndpoint}
                    onChange={(e) => setSelectedEndpoint(e.target.value)}
                    className="flex-1 px-4 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
                  >
                    {endpoints.map((endpoint, index) => (
                      <option key={index} value={endpoint}>
                        {endpoint}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {/* Full URL Display */}
              <div className="bg-gray-900 rounded-lg p-3 border border-gray-700">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-gray-400">Full URL:</span>
                  <button
                    onClick={() => copyToClipboard(buildFullUrl())}
                    className="text-gray-400 hover:text-white transition"
                    title="Copy URL"
                  >
                    <DocumentDuplicateIcon className="h-4 w-4" />
                  </button>
                </div>
                <p className="text-sm text-blue-400 break-all font-mono">
                  {buildFullUrl()}
                </p>
              </div>
            </div>

            {/* Headers */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-gray-300">Headers</h3>
                <button
                  onClick={addHeader}
                  className="text-xs text-blue-400 hover:text-blue-300 transition"
                >
                  + Add Header
                </button>
              </div>
              <div className="space-y-2">
                {headers.map((header, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Header name"
                      value={header.key}
                      onChange={(e) => updateHeader(index, "key", e.target.value)}
                      className="flex-1 px-3 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Value"
                      value={header.value}
                      onChange={(e) => updateHeader(index, "value", e.target.value)}
                      className="flex-1 px-3 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none text-sm"
                    />
                    {headers.length > 1 && (
                      <button
                        onClick={() => removeHeader(index)}
                        className="px-3 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition text-sm"
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Request Body (for POST, PUT, PATCH) */}
            {["POST", "PUT", "PATCH"].includes(selectedMethod) && (
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-300 mb-3">Request Body (JSON)</h3>
                <textarea
                  value={requestBody}
                  onChange={(e) => setRequestBody(e.target.value)}
                  placeholder='{"key": "value"}'
                  className="w-full h-40 px-4 py-3 bg-gray-900 text-white rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none font-mono text-sm"
                />
                <p className="text-xs text-gray-500 mt-2">
                  Enter valid JSON for your request body
                </p>
              </div>
            )}

            {/* Send Button */}
            <button
              onClick={sendRequest}
              disabled={loading}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <ArrowPathIcon className="h-5 w-5 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <PlayIcon className="h-5 w-5" />
                  Send Request
                </>
              )}
            </button>
          </motion.div>

          {/* Response Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gray-800 rounded-xl p-6 border border-gray-700"
          >
            <h2 className="text-xl font-semibold text-white mb-6">Response</h2>

            {error && (
              <div className="mb-4 p-4 bg-red-900/20 border border-red-700 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <XCircleIcon className="h-5 w-5 text-red-400" />
                  <span className="text-red-400 font-semibold">Error</span>
                </div>
                <p className="text-red-300 text-sm">{error}</p>
              </div>
            )}

            {response && (
              <div className="space-y-4">
                {/* Status */}
                <div className="flex items-center gap-3">
                  <div className={`flex items-center gap-2 px-3 py-1 rounded-lg ${
                    response.status >= 200 && response.status < 300
                      ? "bg-green-900/30 text-green-400"
                      : response.status >= 400
                      ? "bg-red-900/30 text-red-400"
                      : "bg-yellow-900/30 text-yellow-400"
                  }`}>
                    {response.status >= 200 && response.status < 300 ? (
                      <CheckCircleIcon className="h-4 w-4" />
                    ) : (
                      <XCircleIcon className="h-4 w-4" />
                    )}
                    <span className="font-semibold">
                      {response.status} {response.statusText}
                    </span>
                  </div>
                  <span className="text-gray-400 text-sm">
                    {response.responseTime}ms
                  </span>
                </div>

                {/* Response Headers */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold text-gray-300">Response Headers</h3>
                    <button
                      onClick={() => copyToClipboard(formatJson(response.headers))}
                      className="text-xs text-blue-400 hover:text-blue-300 transition"
                    >
                      Copy
                    </button>
                  </div>
                  <div className="bg-gray-900 rounded-lg p-3 border border-gray-700 max-h-32 overflow-y-auto">
                    <pre className="text-xs text-gray-400 font-mono">
                      {formatJson(response.headers)}
                    </pre>
                  </div>
                </div>

                {/* Response Body */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold text-gray-300">Response Body</h3>
                    <button
                      onClick={() => copyToClipboard(formatJson(response.data))}
                      className="text-xs text-blue-400 hover:text-blue-300 transition"
                    >
                      Copy
                    </button>
                  </div>
                  <div className="bg-gray-900 rounded-lg p-3 border border-gray-700 max-h-96 overflow-y-auto">
                    <pre className="text-xs text-gray-300 font-mono whitespace-pre-wrap">
                      {typeof response.data === "object" 
                        ? formatJson(response.data)
                        : response.data}
                    </pre>
                  </div>
                </div>
              </div>
            )}

            {!response && !error && !loading && (
              <div className="text-center py-12 text-gray-500">
                <p>No request sent yet</p>
                <p className="text-sm mt-2">Configure your request and click "Send Request"</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

