import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./AnalysisResult.css";

function extractSection(text, start, end) {
  const startIndex = text.indexOf(start);

  if (startIndex === -1) {
    return "";
  }

  const contentStart = startIndex + start.length;

  if (!end) {
    return text.substring(contentStart).trim();
  }

  const endIndex = text.indexOf(end, contentStart);

  if (endIndex === -1) {
    return text.substring(contentStart).trim();
  }

  return text.substring(contentStart, endIndex).trim();
}

function cleanText(text) {
  if (!text) {
    return "";
  }

  return text
    .replace(/\\?={5,}/g, "")
    .replace(/={5,}/g, "")
    .trim();
}

function convertToList(text) {
  if (!text) {
    return [];
  }

  return text
    .split("\n")
    .map((item) => item.trim())
    .filter((item) => item.length > 0)
    .filter((item) => !/^\\?={5,}$/.test(item))
    .map((item) =>
      item
        .replace(/^[-•*]\s*/, "")
        .replace(/^\d+\.\s*/, "")
        .trim()
    )
    .filter((item) => item.length > 0);
}

function AnalysisResult() {
  const navigate = useNavigate();
  const location = useLocation();

  const analysisResult = location.state?.analysisResult || "";

  const [openSection, setOpenSection] = useState("summary");

  const resumeSummary = cleanText(
    extractSection(
      analysisResult,
      "RESUME SUMMARY",
      "MATCHING SKILLS"
    )
  );

  const matchingSkills = cleanText(
    extractSection(
      analysisResult,
      "MATCHING SKILLS",
      "MISSING SKILLS"
    )
  );

  const missingSkills = cleanText(
    extractSection(
      analysisResult,
      "MISSING SKILLS",
      "IMPROVEMENT SUGGESTIONS"
    )
  );

  const improvementSuggestions = cleanText(
    extractSection(
      analysisResult,
      "IMPROVEMENT SUGGESTIONS",
      "MATCH PERCENTAGE"
    )
  );

  const matchPercentageText = extractSection(
    analysisResult,
    "MATCH PERCENTAGE",
    ""
  );

  const matchPercentage =
    matchPercentageText.match(/\d+/)?.[0] || "0";

  const score = Number(matchPercentage);

  const matchingSkillsList = convertToList(matchingSkills);
  const missingSkillsList = convertToList(missingSkills);
  const improvementSuggestionsList =
    convertToList(improvementSuggestions);

  const getScoreMessage = () => {
    if (score >= 90) return "Excellent Match";
    if (score >= 75) return "Strong Match";
    if (score >= 60) return "Good Match";
    if (score >= 40) return "Moderate Match";

    return "Needs Improvement";
  };

  const toggleSection = (section) => {
    setOpenSection(
      openSection === section ? "" : section
    );
  };

  if (!analysisResult) {
    return (
      <div className="result-page">
        <header className="result-navbar">
          <div
            className="result-logo"
            onClick={() => navigate("/dashboard")}
          >
            SkillMatch <span>AI</span>
          </div>
        </header>

        <main className="result-main">
          <div className="result-empty">
            <h1>No analysis found</h1>

            <p>
              Please analyze your resume first to view
              your results.
            </p>

            <button
              onClick={() => navigate("/upload")}
            >
              Analyze Resume →
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="result-page">

      {/* Navbar */}

      <header className="result-navbar">

        <div
          className="result-logo"
          onClick={() => navigate("/dashboard")}
        >
          SkillMatch <span>AI</span>
        </div>

        <button
          className="result-dashboard-button"
          onClick={() => navigate("/dashboard")}
        >
          Dashboard
        </button>

      </header>


      {/* Main */}

      <main className="result-main">

        <div className="result-container">

          {/* Hero */}

          <section className="result-hero">

            <div className="result-hero-content">

              <div className="result-eyebrow">
                <span>✓</span>
                ANALYSIS COMPLETE
              </div>

              <h1>
                Your resume match
                <br />
                is ready.
              </h1>

              <p>
                Here's how your resume compares with
                the target position.
              </p>

            </div>


            {/* Score */}

            <div className="result-score-area">

              <div
                className="result-score-ring"
                style={{
                  "--score": `${score * 3.6}deg`,
                }}
              >
                <div className="result-score-inner">

                  <strong>{score}%</strong>

                  <span>MATCH</span>

                </div>
              </div>

              <div className="result-score-label">
                {getScoreMessage()}
              </div>

              <p>
                Overall match
              </p>

            </div>

          </section>


          {/* Summary */}

          {resumeSummary && (
            <section className="result-section">

              <div className="result-section-heading">

                <span className="result-section-label">
                  RESUME INSIGHT
                </span>

                <h2>
                  Resume Summary
                </h2>

              </div>

              <div className="summary-content">
                {resumeSummary}
              </div>

            </section>
          )}


          {/* Skills */}

          <section className="skills-grid">

            {matchingSkillsList.length > 0 && (
              <div className="result-card">

                <div className="result-card-heading">

                  <div className="card-icon success">
                    ✓
                  </div>

                  <div>
                    <span>
                      STRENGTHS
                    </span>

                    <h2>
                      Matching Skills
                    </h2>
                  </div>

                </div>

                <div className="skill-list">

                  {matchingSkillsList.map(
                    (skill, index) => (
                      <div
                        className="skill-chip success-chip"
                        key={index}
                      >
                        <span>✓</span>
                        {skill}
                      </div>
                    )
                  )}

                </div>

              </div>
            )}


            {missingSkillsList.length > 0 && (
              <div className="result-card">

                <div className="result-card-heading">

                  <div className="card-icon warning">
                    +
                  </div>

                  <div>
                    <span>
                      SKILL GAPS
                    </span>

                    <h2>
                      Missing Skills
                    </h2>
                  </div>

                </div>

                <div className="skill-list">

                  {missingSkillsList.map(
                    (skill, index) => (
                      <div
                        className="skill-chip warning-chip"
                        key={index}
                      >
                        <span>+</span>
                        {skill}
                      </div>
                    )
                  )}

                </div>

              </div>
            )}

          </section>


          {/* Suggestions */}

          {improvementSuggestionsList.length > 0 && (
            <section className="result-section">

              <div className="result-section-heading">

                <span className="result-section-label">
                  AI RECOMMENDATIONS
                </span>

                <h2>
                  Improve your resume
                </h2>

              </div>

              <div className="suggestions-list">

                {improvementSuggestionsList.map(
                  (suggestion, index) => (
                    <div
                      className="suggestion-row"
                      key={index}
                    >

                      <div className="suggestion-number">
                        {String(index + 1).padStart(
                          2,
                          "0"
                        )}
                      </div>

                      <p>
                        {suggestion}
                      </p>

                    </div>
                  )
                )}

              </div>

            </section>
          )}


          {/* AI Details */}

          <section className="ai-details">

            <div className="ai-details-heading">

              <div>

                <span className="result-section-label">
                  AI ANALYSIS DETAILS
                </span>

                <h2>
                  Explore the detailed analysis
                </h2>

                <p>
                  Review the individual insights
                  generated by SkillMatch AI.
                </p>

              </div>

              <span className="ai-badge">
                AI GENERATED
              </span>

            </div>


            {/* Summary accordion */}

            <div className="accordion">

              <button
                className="accordion-button"
                onClick={() =>
                  toggleSection("summary")
                }
              >
                <span>
                  Resume Summary
                </span>

                <span>
                  {openSection === "summary"
                    ? "−"
                    : "+"}
                </span>
              </button>

              {openSection === "summary" && (
                <div className="accordion-content">
                  <p>
                    {resumeSummary}
                  </p>
                </div>
              )}

            </div>


            {/* Matching skills */}

            <div className="accordion">

              <button
                className="accordion-button"
                onClick={() =>
                  toggleSection("matching")
                }
              >
                <span>
                  Matching Skills
                </span>

                <span>
                  {openSection === "matching"
                    ? "−"
                    : "+"}
                </span>
              </button>

              {openSection === "matching" && (
                <div className="accordion-content">

                  <div className="detail-list">

                    {matchingSkillsList.map(
                      (skill, index) => (
                        <span key={index}>
                          {skill}
                        </span>
                      )
                    )}

                  </div>

                </div>
              )}

            </div>


            {/* Missing skills */}

            <div className="accordion">

              <button
                className="accordion-button"
                onClick={() =>
                  toggleSection("missing")
                }
              >
                <span>
                  Missing Skills
                </span>

                <span>
                  {openSection === "missing"
                    ? "−"
                    : "+"}
                </span>
              </button>

              {openSection === "missing" && (
                <div className="accordion-content">

                  <div className="detail-list">

                    {missingSkillsList.map(
                      (skill, index) => (
                        <span key={index}>
                          {skill}
                        </span>
                      )
                    )}

                  </div>

                </div>
              )}

            </div>


            {/* Suggestions */}

            <div className="accordion">

              <button
                className="accordion-button"
                onClick={() =>
                  toggleSection("suggestions")
                }
              >
                <span>
                  Improvement Suggestions
                </span>

                <span>
                  {openSection === "suggestions"
                    ? "−"
                    : "+"}
                </span>
              </button>

              {openSection === "suggestions" && (
                <div className="accordion-content">

                  <div className="detail-suggestions">

                    {improvementSuggestionsList.map(
                      (suggestion, index) => (
                        <div key={index}>
                          <strong>
                            {String(index + 1).padStart(
                              2,
                              "0"
                            )}
                          </strong>

                          <p>
                            {suggestion}
                          </p>
                        </div>
                      )
                    )}

                  </div>

                </div>
              )}

            </div>


            {/* Match percentage */}

            <div className="accordion">

              <button
                className="accordion-button"
                onClick={() =>
                  toggleSection("score")
                }
              >
                <span>
                  Match Percentage
                </span>

                <span>
                  {openSection === "score"
                    ? "−"
                    : "+"}
                </span>
              </button>

              {openSection === "score" && (
                <div className="accordion-content score-detail">
                  <strong>
                    {score}%
                  </strong>

                  <span>
                    {getScoreMessage()}
                  </span>
                </div>
              )}

            </div>

          </section>


          {/* Bottom action */}

          <div className="result-bottom-action">

            <button
              onClick={() => navigate("/upload")}
            >
              Analyze Another Resume
              <span>→</span>
            </button>

          </div>

        </div>

      </main>

    </div>
  );
}

export default AnalysisResult;