import { motion } from "framer-motion";
import { 
  CloudIcon, 
  CurrencyDollarIcon, 
  BoltIcon,
  ServerIcon,
  ChartBarIcon,
  ShieldCheckIcon
} from "@heroicons/react/24/outline";

export default function Docs() {
  const sections = [
    {
      id: "what-is-sail",
      title: "What is SAIL?",
      icon: <CloudIcon className="h-8 w-8 text-blue-400" />,
      content: (
        <div className="space-y-4">
          <p className="text-gray-300 leading-relaxed">
            <strong className="text-white">SAIL (Serverless Architecture Integration Layer)</strong> is an intelligent 
            deployment platform that automatically transforms traditional applications into serverless architectures. 
            It analyzes your project, detects the technology stack, and deploys it to AWS serverless infrastructure 
            with zero configuration required.
          </p>
          <p className="text-gray-300 leading-relaxed">
            SAIL eliminates the complexity of cloud deployment by handling infrastructure provisioning, 
            configuration, and optimization automatically. Whether you have a static website, a Spring Boot 
            application, or a full-stack project, SAIL makes serverless deployment as simple as uploading a file.
          </p>
        </div>
      )
    },
    {
      id: "serverless",
      title: "Understanding Serverless Architecture",
      icon: <BoltIcon className="h-8 w-8 text-yellow-400" />,
      content: (
        <div className="space-y-4">
          <p className="text-gray-300 leading-relaxed">
            <strong className="text-white">Serverless computing</strong> is a cloud computing model where the cloud 
            provider manages the infrastructure, and you only pay for the compute time you consume. Unlike traditional 
            hosting, you don't need to provision, scale, or manage servers.
          </p>
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <h4 className="text-white font-semibold mb-2">Key Benefits:</h4>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              <li><strong className="text-white">No Server Management:</strong> Focus on code, not infrastructure</li>
              <li><strong className="text-white">Automatic Scaling:</strong> Handles traffic spikes seamlessly</li>
              <li><strong className="text-white">Pay-Per-Use:</strong> Only pay for actual usage, not idle time</li>
              <li><strong className="text-white">High Availability:</strong> Built-in redundancy and fault tolerance</li>
              <li><strong className="text-white">Faster Deployment:</strong> Deploy in seconds, not hours</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: "how-it-works",
      title: "How SAIL Works",
      icon: <ServerIcon className="h-8 w-8 text-green-400" />,
      content: (
        <div className="space-y-4">
          <div className="space-y-3">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">1</div>
              <div>
                <h4 className="text-white font-semibold mb-1">Project Analysis</h4>
                <p className="text-gray-300">
                  SAIL automatically scans your project files to detect the technology stack, 
                  dependencies, and configuration requirements.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">2</div>
              <div>
                <h4 className="text-white font-semibold mb-1">Infrastructure Provisioning</h4>
                <p className="text-gray-300">
                  Based on the analysis, SAIL automatically provisions the appropriate AWS services 
                  (Lambda, API Gateway, S3, etc.) with optimal configurations.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">3</div>
              <div>
                <h4 className="text-white font-semibold mb-1">Deployment & Optimization</h4>
                <p className="text-gray-300">
                  Your application is deployed to AWS with automatic optimization for performance, 
                  security, and cost efficiency.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">4</div>
              <div>
                <h4 className="text-white font-semibold mb-1">Live URLs & Analytics</h4>
                <p className="text-gray-300">
                  Get instant access to your live application URLs and real-time cost analytics 
                  to monitor usage and expenses.
                </p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "aws-services",
      title: "AWS Services Used by SAIL",
      icon: <CloudIcon className="h-8 w-8 text-orange-400" />,
      content: (
        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2">AWS Lambda</h4>
              <p className="text-gray-300 text-sm">
                Serverless compute service that runs your code without managing servers. 
                Perfect for API backends and server-side logic.
              </p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2">API Gateway</h4>
              <p className="text-gray-300 text-sm">
                Fully managed service for creating, publishing, and managing REST APIs. 
                Handles authentication, throttling, and request routing.
              </p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2">Amazon S3</h4>
              <p className="text-gray-300 text-sm">
                Object storage service for hosting static websites and assets. 
                Provides high durability and availability.
              </p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2">CloudFront</h4>
              <p className="text-gray-300 text-sm">
                Content delivery network (CDN) that speeds up content delivery globally 
                with low latency and high transfer speeds.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "cost-effectiveness",
      title: "Cost Effectiveness",
      icon: <CurrencyDollarIcon className="h-8 w-8 text-green-400" />,
      content: (
        <div className="space-y-4">
          <p className="text-gray-300 leading-relaxed">
            Serverless architecture with SAIL offers <strong className="text-white">significant cost savings</strong> 
            compared to traditional hosting, especially for applications with variable or low traffic.
          </p>
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h4 className="text-white font-semibold mb-4">Cost Comparison Example:</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center pb-3 border-b border-gray-700">
                <span className="text-gray-300">Traditional Hosting (24/7 server)</span>
                <span className="text-red-400 font-semibold">~$14/month</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-gray-700">
                <span className="text-gray-300">Serverless SAIL (pay-per-use)</span>
                <span className="text-green-400 font-semibold">~$2.80/month</span>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-white font-semibold">Savings</span>
                <span className="text-green-400 font-bold text-lg">~80% reduction</span>
              </div>
            </div>
          </div>
          <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-4">
            <h4 className="text-blue-300 font-semibold mb-2">Why Serverless is Cost-Effective:</h4>
            <ul className="list-disc list-inside space-y-1 text-gray-300 text-sm">
              <li>No charges for idle time - only pay when your code runs</li>
              <li>Automatic scaling means no over-provisioning</li>
              <li>No upfront costs or long-term commitments</li>
              <li>Granular billing - pay for exact usage down to the millisecond</li>
              <li>Free tier available for low-traffic applications</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: "use-cases",
      title: "Use Cases & Project Types",
      icon: <ChartBarIcon className="h-8 w-8 text-purple-400" />,
      content: (
        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2">Static Websites</h4>
              <p className="text-gray-300 text-sm mb-2">
                Perfect for portfolios, landing pages, documentation sites, and single-page applications.
              </p>
              <p className="text-gray-400 text-xs">
                Deployed to S3 + CloudFront for global CDN distribution
              </p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2">Spring Boot APIs</h4>
              <p className="text-gray-300 text-sm mb-2">
                REST APIs, microservices, and backend services that need server-side processing.
              </p>
              <p className="text-gray-400 text-xs">
                Deployed to Lambda with API Gateway for HTTP endpoints
              </p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2">Full-Stack Applications</h4>
              <p className="text-gray-300 text-sm mb-2">
                Applications with both frontend and backend components.
              </p>
              <p className="text-gray-400 text-xs">
                Frontend on S3, backend on Lambda with API Gateway
              </p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2">Low-Traffic Applications</h4>
              <p className="text-gray-300 text-sm mb-2">
                Perfect for MVPs, prototypes, and applications with variable traffic.
              </p>
              <p className="text-gray-400 text-xs">
                Pay only for actual usage, not idle server time
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "security",
      title: "Security & Best Practices",
      icon: <ShieldCheckIcon className="h-8 w-8 text-blue-400" />,
      content: (
        <div className="space-y-4">
          <p className="text-gray-300 leading-relaxed">
            SAIL implements <strong className="text-white">AWS security best practices</strong> to ensure your 
            applications are secure by default.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2">IAM Roles & Permissions</h4>
              <p className="text-gray-300 text-sm">
                Least-privilege access policies for all AWS resources
              </p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2">HTTPS by Default</h4>
              <p className="text-gray-300 text-sm">
                All endpoints use SSL/TLS encryption for secure communication
              </p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2">VPC Configuration</h4>
              <p className="text-gray-300 text-sm">
                Network isolation and security groups for Lambda functions
              </p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
              <h4 className="text-white font-semibold mb-2">Environment Variables</h4>
              <p className="text-gray-300 text-sm">
                Secure storage of sensitive configuration data
              </p>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 py-16">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            SAIL Documentation
          </h1>
          <p className="text-xl text-gray-400">
            Learn about serverless architecture, AWS services, and how SAIL makes deployment effortless
          </p>
        </motion.div>

        {/* Table of Contents */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gray-800 rounded-xl p-6 mb-12 border border-gray-700"
        >
          <h2 className="text-white font-semibold mb-4">Table of Contents</h2>
          <ul className="space-y-2">
            {sections.map((section, index) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-blue-400 hover:text-blue-300 transition flex items-center gap-2"
                >
                  <span className="text-gray-500">{index + 1}.</span>
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Sections */}
        <div className="space-y-12">
          {sections.map((section, index) => (
            <motion.section
              key={section.id}
              id={section.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="bg-gray-800 rounded-xl p-8 border border-gray-700 scroll-mt-20"
            >
              <div className="flex items-center gap-4 mb-6">
                {section.icon}
                <h2 className="text-2xl font-bold text-white">{section.title}</h2>
              </div>
              <div className="text-gray-300">
                {section.content}
              </div>
            </motion.section>
          ))}
        </div>

        {/* Footer CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-16 text-center bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-xl p-8 border border-blue-700"
        >
          <h3 className="text-2xl font-bold text-white mb-4">Ready to Deploy?</h3>
          <p className="text-gray-300 mb-6">
            Start deploying your projects to serverless infrastructure in minutes
          </p>
          <a
            href="/upload"
            className="inline-block px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition"
          >
            Get Started Now
          </a>
        </motion.div>
      </div>
    </div>
  );
}


