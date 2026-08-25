import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

import Register from "./Register";
import Login from "./Login";
import Dashboard from "./Dashboard";
import AnalyzeResume from "./AnalyzeResume";

import ResumeUpload from "./pages/ResumeUpload";
import Analysis from "./pages/Analysis";
import AnalysisResult from "./pages/AnalysisResult";
import NotFound from "./pages/NotFound";


/* -------------------------
   Login Page
------------------------- */

function LoginPage() {
  const navigate = useNavigate();

  return (
    <Login
      onLoginSuccess={() => {
        navigate("/dashboard");
      }}
    />
  );
}


/* -------------------------
   Register Page
------------------------- */

function RegisterPage() {
  const navigate = useNavigate();

  return (
    <>
      <Register />

      <button onClick={() => navigate("/login")}>
        Back to Login
      </button>
    </>
  );
}


/* -------------------------
   Protected Route
------------------------- */

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}


/* -------------------------
   Dashboard Page
------------------------- */

function DashboardPage() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <Dashboard
      onLogout={handleLogout}
      onAnalyze={() => navigate("/upload")}
      analysisResult=""
    />
  );
}


/* -------------------------
   App
------------------------- */

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Login */}
        <Route
          path="/login"
          element={<LoginPage />}
        />


        {/* Register */}
        <Route
          path="/register"
          element={<RegisterPage />}
        />


        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />


        {/* Old Analyze Resume page
            Keep temporarily until migration is complete */}
        <Route
          path="/old-analyze"
          element={
            <ProtectedRoute>
              <AnalyzeResume />
            </ProtectedRoute>
          }
        />


        {/* Resume Upload */}
        <Route
          path="/upload"
          element={
            <ProtectedRoute>
              <ResumeUpload />
            </ProtectedRoute>
          }
        />


        {/* Job Description / Analysis */}
        <Route
          path="/analysis"
          element={
            <ProtectedRoute>
              <Analysis />
            </ProtectedRoute>
          }
        />


        {/* Analysis Result */}
        <Route
          path="/result"
          element={
            <ProtectedRoute>
              <AnalysisResult />
            </ProtectedRoute>
          }
        />


        {/* Home */}
        <Route
          path="/"
          element={
            <Navigate
              to={
                localStorage.getItem("token")
                  ? "/dashboard"
                  : "/login"
              }
              replace
            />
          }
        />


        {/* Invalid URL */}
        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;