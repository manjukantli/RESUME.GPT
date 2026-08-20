import { useState } from "react";
import Register from "./Register";
import Login from "./Login";
import Dashboard from "./Dashboard";
import AnalyzeResume from "./AnalyzeResume";

function App() {
  const [page, setPage] = useState(
    localStorage.getItem("token") ? "dashboard" : "login"
  );

  const handleLoginSuccess = () => {
    setPage("dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setPage("login");
  };

  const handleAnalyze = () => {
    setPage("analyze");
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
          onAnalyze={handleAnalyze}
        />
      )}

      {page === "analyze" && (
        <AnalyzeResume />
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
    </div>
  );
}

export default App;