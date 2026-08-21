import { useState } from "react";
import Register from "./Register";
import Login from "./Login";
import Dashboard from "./Dashboard";
import AnalyzeResume from "./AnalyzeResume";

function App() {
  const [page, setPage] = useState(
    localStorage.getItem("token") ? "dashboard" : "login"
  );

  const [analysisResult, setAnalysisResult] = useState("");

  const handleLoginSuccess = () => {
    setPage("dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setAnalysisResult("");
    setPage("login");
  };

  return (
    <div>
      {page === "login" && (
        <Login onLoginSuccess={handleLoginSuccess} />
      )}

      {page === "register" && (
        <Register />
      )}

      {page === "dashboard" && (
        <Dashboard
          onLogout={handleLogout}
          onAnalyze={() => setPage("analyze")}
          analysisResult={analysisResult}
        />
      )}

      {page === "analyze" && (
        <AnalyzeResume
          onAnalysisComplete={(result) => {
            setAnalysisResult(result);
          }}
        />
      )}

      {page === "login" && (
        <button onClick={() => setPage("register")}>
          Create Account
        </button>
      )}

      {page === "register" && (
        <button onClick={() => setPage("login")}>
          Back to Login
        </button>
      )}

      {page === "analyze" && (
        <button onClick={() => setPage("dashboard")}>
          Back to Dashboard
        </button>
      )}
    </div>
  );
}

export default App;