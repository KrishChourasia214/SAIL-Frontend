import { motion } from "framer-motion";
import SailRequestFlow from "../components/SailRequestFlow";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white dark:from-gray-900 dark:to-gray-800">
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight text-gray-900 dark:text-white">
              Transform Traditional Projects  
              <span className="text-blue-600"> Into Serverless </span>
              Instantly
            </h1>

            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-lg">
              SAIL (Serverless Architecture Integration Layer) analyzes your project,
              detects its tech stack, deploys it to AWS serverless infrastructure, and
              provides live URLs & cost analytics — all automatically.
            </p>

            <a
              href="/upload"
              className="inline-block px-8 py-4 rounded-xl bg-blue-600 text-white text-lg font-medium shadow-lg hover:bg-blue-700 transition"
            >
              Get Started
            </a>
          </motion.div>

          {/* Right Animation - Request Flow */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="flex justify-center items-center"
          >
            <SailRequestFlow />
          </motion.div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="bg-white dark:bg-gray-900 border-t dark:border-gray-700 py-20">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <h2 className="text-3xl font-bold text-center mb-16 text-gray-900 dark:text-white">
            Why Choose <span className="text-blue-600">SAIL?</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            
            {/* Card 1 */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="p-6 bg-indigo-50 dark:bg-gray-800 rounded-xl shadow-sm"
            >
              <h3 class="text-xl font-semibold mb-4 dark:text-white">Automated Deployment</h3>
              <p class="text-gray-600 dark:text-gray-300">
                Upload your ZIP or GitHub repo and SAIL handles serverless deployment using AWS Lambda, API Gateway & S3.
              </p>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="p-6 bg-indigo-50 dark:bg-gray-800 rounded-xl shadow-sm"
            >
              <h3 class="text-xl font-semibold mb-4 dark:text-white">Smart Project Detection</h3>
              <p class="text-gray-600 dark:text-gray-300">
                Identifies static websites and Spring Boot APIs to generate the right serverless architecture instantly.
              </p>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="p-6 bg-indigo-50 dark:bg-gray-800 rounded-xl shadow-sm"
            >
              <h3 class="text-xl font-semibold mb-4 dark:text-white">Cost Analytics</h3>
              <p class="text-gray-600 dark:text-gray-300">
                Visual comparison of traditional hosting vs serverless model with charts & real-world estimates.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-indigo-50 dark:bg-gray-800">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-16 dark:text-white">
            How SAIL Works
          </h2>

          <div className="grid md:grid-cols-4 gap-10 text-center">

            {/* Step 1 */}
            <div className="space-y-3">
              <div className="w-16 h-16 mx-auto bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl">
                1
              </div>
              <h4 className="font-semibold dark:text-white">Upload Project</h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                ZIP or GitHub repo.
              </p>
            </div>

            {/* Step 2 */}
            <div className="space-y-3">
              <div className="w-16 h-16 mx-auto bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl">
                2
              </div>
              <h4 className="font-semibold dark:text-white">Analyze & Detect</h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Static / Spring Boot auto-detected.
              </p>
            </div>

            {/* Step 3 */}
            <div className="space-y-3">
              <div className="w-16 h-16 mx-auto bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl">
                3
              </div>
              <h4 className="font-semibold dark:text-white">Serverless Deployment</h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Deploys via S3, CloudFront, Lambda.
              </p>
            </div>

            {/* Step 4 */}
            <div className="space-y-3">
              <div className="w-16 h-16 mx-auto bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl">
                4
              </div>
              <h4 className="font-semibold dark:text-white">Get URL & Cost</h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Live URLs + analytics dashboard.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
