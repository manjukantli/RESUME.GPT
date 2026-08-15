function Dashboard({ onLogout }) {
  return (
    <div>
      <h1>SkillMatch AI</h1>

      <h2>Dashboard</h2>

      <p>Welcome to SkillMatch AI!</p>

      <button>
        Analyze Resume
      </button>

      <br />
      <br />

      <button onClick={onLogout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;