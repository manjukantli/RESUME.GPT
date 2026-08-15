import { useState } from "react";
import Register from "./Register";
import Login from "./Login";
import Dashboard from "./Dashboard";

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

  return (
    <div>
      {page === "login" && (
        <Login onLoginSuccess={handleLoginSuccess} />
      )}

      {page === "register" && (
        <Register />
      )}

      {page === "dashboard" && (
        <Dashboard onLogout={handleLogout} />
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