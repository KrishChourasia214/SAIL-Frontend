import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./pages/Navbar";
import Landing from "./pages/Landing";
import Upload from "./pages/Upload";
import DeployStepper from "./pages/DeployStepper";
import DeploymentResult from "./pages/DeploymentResult";
import History from "./pages/History";
import Docs from "./pages/Docs";
import ApiTester from "./pages/ApiTester";
import ErrorPage from "./pages/ErrorPage";
import ToastProvider from "./pages/ToastContainer";

export default function App() {
    return (
      <ToastProvider>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/upload" element={<Upload />} />
            <Route path="/deploy" element={<DeployStepper />} />
            <Route path="/deployment-result" element={<DeploymentResult />} />
            <Route path="/history" element={<History />} />
            <Route path="/docs" element={<Docs />} />
            <Route path="/api-test" element={<ApiTester />} />
            <Route path="/error" element={<ErrorPage />} />
            <Route path="*" element={<ErrorPage />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    );
  }  
