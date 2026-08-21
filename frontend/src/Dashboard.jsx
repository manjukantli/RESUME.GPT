function Dashboard({
  onLogout,
  onAnalyze,
  analysisResult,
}) {
  const matchPercentage =
    analysisResult?.match(/MATCH PERCENTAGE[\s\S]*?(\d+)%/)?.[1] || null;

  return (
    <div className="dashboard-page">

      {/* Navigation */}
      <nav className="dashboard-nav">

        <div className="brand">
          <div className="brand-icon">S</div>
          <span>SKILL MATCH AI</span>
        </div>

        <button
          className="logout-button"
          onClick={onLogout}
        >
          Logout
        </button>

      </nav>

      {/* Main Dashboard */}
      <main className="dashboard-main">

        {/* Welcome Section */}
        <section className="welcome-section">

          <div>
            <p className="eyebrow">
              RESUME INTELLIGENCE
            </p>

            <h1>
              Turn your resume into
              <span> opportunity.</span>
            </h1>

            <p className="welcome-text">
              Compare your resume with a job description
              and discover how well your skills match the role.
            </p>

            <button
              className="primary-button"
              onClick={onAnalyze}
            >
              Analyze My Resume
            </button>
          </div>

          {/* Visual Area */}
          <div className="dashboard-visual">

            <div className="visual-glow"></div>

            <div className="resume-card">

              <div className="resume-top">

                <div className="resume-avatar"></div>

                <div>
                  <div className="resume-line large"></div>
                  <div className="resume-line small"></div>
                </div>

              </div>

              <div className="resume-content">

                <div className="resume-line"></div>
                <div className="resume-line"></div>
                <div className="resume-line short"></div>

                <div className="skill-row">
                  <span>Java</span>
                  <span>Spring Boot</span>
                  <span>SQL</span>
                </div>

                <div className="resume-line"></div>
                <div className="resume-line short"></div>

              </div>

            </div>

            {/* Match Score */}

            <div className="match-orb">

              <span>
                {matchPercentage
                  ? `${matchPercentage}%`
                  : "--"}
              </span>

              <small>
                {matchPercentage
                  ? "MATCH"
                  : "NO ANALYSIS"}
              </small>

            </div>

          </div>

        </section>

        {/* Latest Analysis */}

        {matchPercentage && (
          <section className="latest-analysis">

            <div>

              <p className="eyebrow">
                LATEST ANALYSIS
              </p>

              <h2>
                Your resume scored{" "}
                <span>{matchPercentage}%</span>
              </h2>

              <p>
                Your latest resume analysis has been
                successfully completed.
              </p>

            </div>

            <button
              className="secondary-button"
              onClick={onAnalyze}
            >
              Analyze Again
            </button>

          </section>
        )}

        {/* Feature Cards */}

        <section className="feature-section">

          <div className="feature-card">

            <div className="feature-number">
              01
            </div>

            <h3>
              Upload Resume
            </h3>

            <p>
              Upload your PDF resume and let SKILL MATCH AI
              extract the important information.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-number">
              02
            </div>

            <h3>
              Add Job Description
            </h3>

            <p>
              Paste the job description for the position
              you're interested in.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-number">
              03
            </div>

            <h3>
              Get AI Insights
            </h3>

            <p>
              Receive matching skills, missing skills,
              improvement suggestions and a match score.
            </p>

          </div>

        </section>

        {/* Bottom Information */}

        <section className="dashboard-info">

          <div>
            <span className="info-label">
              POWERED BY
            </span>

            <strong>
              SKILL MATCH AI
            </strong>
          </div>

          <div>
            <span className="info-label">
              SUPPORTED FORMAT
            </span>

            <strong>
              PDF
            </strong>
          </div>

          <div>
            <span className="info-label">
              ANALYSIS
            </span>

            <strong>
              Skills + Match + Suggestions
            </strong>
          </div>

        </section>

      </main>

    </div>
  );
}

export default Dashboard;