import { useState } from "react";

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

function AnalyzeResume({ onAnalysisComplete }) {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [message, setMessage] = useState("");
  const [analysisResult, setAnalysisResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [showFullResponse, setShowFullResponse] = useState(false);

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

  const score = Number(matchPercentage) || 0;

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

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];

    if (!selectedFile) {
      return;
    }

    if (selectedFile.type !== "application/pdf") {
      setMessage("Please select a PDF file.");
      setFile(null);
      return;
    }

    setFile(selectedFile);
    setMessage("");
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select your resume PDF.");
      return;
    }

    if (!jobDescription.trim()) {
      setMessage("Please enter the job description.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    setMessage("");
    setAnalysisResult("");
    setShowFullResponse(false);

    try {
      // Step 1: Upload resume
      const uploadResponse = await fetch(
        "http://localhost:8080/api/resume/upload",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: formData,
        }
      );

      const uploadResult = await uploadResponse.text();

      if (!uploadResponse.ok) {
        setMessage("Resume upload failed: " + uploadResult);
        return;
      }

      setMessage("Resume uploaded. Preparing analysis...");

      // Step 2: Analyze resume
      const analysisResponse = await fetch(
        "http://localhost:8080/api/ai/analyze",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(jobDescription),
        }
      );

      const result = await analysisResponse.text();

      if (analysisResponse.ok) {
        setAnalysisResult(result);

        if (onAnalysisComplete) {
          onAnalysisComplete(result);
        }

        setMessage("Analysis completed successfully.");
      } else {
        setMessage("Analysis failed: " + result);
      }
    } catch (error) {
      console.error(error);

      setMessage(
        "Unable to connect to the backend. Please make sure the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="analyze-page">

      {/* Background decoration */}
      <div className="ambient ambient-one"></div>
      <div className="ambient ambient-two"></div>

      {/* Header */}
      <header className="analyze-header">

        <div className="analyze-brand">
          <div className="brand-icon">S</div>

          <div>
            <span className="brand-name">
              SKILL MATCH AI
            </span>

            <span className="brand-subtitle">
              Resume Intelligence
            </span>
          </div>
        </div>

        <div className="header-status">
          <span className="status-dot"></span>
          AI ANALYSIS
        </div>

      </header>

      <main className="analyze-main">

        {/* Hero */}
        <section className="analyze-intro">

          <div className="eyebrow">
            <span className="eyebrow-dot"></span>
            AI-POWERED RESUME ANALYSIS
          </div>

          <h1>
            Discover how well your
            <span> resume matches the role.</span>
          </h1>

          <p>
            Upload your resume and compare it against a target
            job description to uncover your strengths, skill
            gaps and opportunities for improvement.
          </p>

        </section>

        {/* Input cards */}
        <section className="analysis-workspace">

          {/* Resume upload */}
          <div className="analysis-input-card">

            <div className="card-heading">

              <span className="step-number">
                01
              </span>

              <div>
                <h2>Upload your resume</h2>
                <p>PDF format only</p>
              </div>

            </div>

            <label
              className={`upload-zone ${
                file ? "file-selected" : ""
              }`}
            >

              <input
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
              />

              <div className="upload-icon">
                ↑
              </div>

              {file ? (
                <>
                  <strong>{file.name}</strong>

                  <span className="upload-success">
                    ✓ PDF selected successfully
                  </span>
                </>
              ) : (
                <>
                  <strong>Select your resume</strong>

                  <span>
                    Click here to choose a PDF file
                  </span>
                </>
              )}

            </label>

          </div>

          {/* Job description */}
          <div className="analysis-input-card">

            <div className="card-heading">

              <span className="step-number">
                02
              </span>

              <div>
                <h2>Add job description</h2>
                <p>Paste the target role description</p>
              </div>

            </div>

            <textarea
              className="job-description-input"
              value={jobDescription}
              onChange={(event) =>
                setJobDescription(event.target.value)
              }
              placeholder="Paste the job description here..."
            />

            <div className="character-count">
              {jobDescription.length} characters
            </div>

          </div>

        </section>

        {/* Analyze button */}
        <section className="analyze-action">

          <button
            className={`analyze-button ${
              loading ? "is-loading" : ""
            }`}
            onClick={handleUpload}
            disabled={loading}
          >

            {loading ? (
              <>
                <span className="button-spinner"></span>
                Analyzing your resume...
              </>
            ) : (
              <>
                Analyze Resume
                <span className="button-arrow">→</span>
              </>
            )}

          </button>

          {message && (
            <p
              className={`analysis-message ${
                message.includes("successfully")
                  ? "success"
                  : "error"
              }`}
            >
              {message}
            </p>
          )}

        </section>

        {/* Analysis report */}
        {analysisResult && (
          <section className="analysis-report">

            {/* Report header */}
            <div className="report-top">

              <div className="report-title-area">

                <div className="completion-badge">
                  <span>✓</span>
                  ANALYSIS COMPLETE
                </div>

                <h2>
                  Your SkillMatch
                  <span> AI Report</span>
                </h2>

                <p>
                  AI-powered insights based on your resume
                  and target role.
                </p>

              </div>

              {/* Score */}
              <div className="score-container">

                <div
                  className="score-ring"
                  style={{
                    "--score": `${score * 3.6}deg`,
                  }}
                >
                  <div className="score-ring-inner">

                    <strong>{score}%</strong>

                    <span>MATCH SCORE</span>

                  </div>
                </div>

                <div className="score-message">
                  {getScoreMessage()}
                </div>

              </div>

            </div>

            {/* Summary */}
            {resumeSummary && (
              <div className="report-card summary-card">

                <div className="report-card-header">

                  <div className="section-icon">
                    ✦
                  </div>

                  <div>
                    <span className="section-label">
                      RESUME INSIGHT
                    </span>

                    <h3>
                      Resume Summary
                    </h3>
                  </div>

                </div>

                <p className="summary-text">
                  {resumeSummary}
                </p>

              </div>
            )}

            {/* Skills */}
            <div className="report-grid">

              {/* Matching */}
              {matchingSkillsList.length > 0 && (
                <div className="report-card skill-card matching-card">

                  <div className="report-card-header">

                    <div className="section-icon success-icon">
                      ✓
                    </div>

                    <div>
                      <span className="section-label">
                        STRENGTHS
                      </span>

                      <h3>
                        Matching Skills
                      </h3>
                    </div>

                  </div>

                  <div className="skill-list">

                    {matchingSkillsList.map(
                      (skill, index) => (
                        <span
                          className="skill-chip matching-chip"
                          key={index}
                        >
                          <span>✓</span>
                          {skill}
                        </span>
                      )
                    )}

                  </div>

                </div>
              )}

              {/* Missing */}
              {missingSkillsList.length > 0 && (
                <div className="report-card skill-card missing-card">

                  <div className="report-card-header">

                    <div className="section-icon warning-icon">
                      !
                    </div>

                    <div>
                      <span className="section-label">
                        SKILL GAPS
                      </span>

                      <h3>
                        Missing Skills
                      </h3>
                    </div>

                  </div>

                  <div className="skill-list">

                    {missingSkillsList.map(
                      (skill, index) => (
                        <span
                          className="skill-chip missing-chip"
                          key={index}
                        >
                          <span>+</span>
                          {skill}
                        </span>
                      )
                    )}

                  </div>

                </div>
              )}

            </div>

            {/* Suggestions */}
            {improvementSuggestionsList.length > 0 && (
              <div className="report-card suggestions-card">

                <div className="report-card-header">

                  <div className="section-icon ai-icon">
                    ✦
                  </div>

                  <div>
                    <span className="section-label">
                      AI RECOMMENDATIONS
                    </span>

                    <h3>
                      Improve Your Resume
                    </h3>
                  </div>

                </div>

                <div className="suggestion-list">

                  {improvementSuggestionsList.map(
                    (suggestion, index) => (
                      <div
                        className="suggestion-item"
                        key={index}
                      >

                        <div className="suggestion-number">
                          {String(index + 1).padStart(2, "0")}
                        </div>

                        <p>
                          {suggestion}
                        </p>

                      </div>
                    )
                  )}

                </div>

              </div>
            )}

            {/* Full AI response */}
            <div className="ai-details-card">

              <div className="ai-details-content">

                <div className="ai-details-icon">
                  ✦
                </div>

                <div>
                  <span className="section-label">
                    AI ANALYSIS DETAILS
                  </span>

                  <h3>
                    Explore the complete AI response
                  </h3>

                  <p>
                    View the complete response generated
                    by SkillMatch AI.
                  </p>
                </div>

              </div>

              <button
                className="details-button"
                onClick={() =>
                  setShowFullResponse(!showFullResponse)
                }
              >
                {showFullResponse
                  ? "Hide Full Analysis"
                  : "View Full Analysis"}

                <span
                  className={
                    showFullResponse
                      ? "arrow rotated"
                      : "arrow"
                  }
                >
                  ↓
                </span>
              </button>

              {showFullResponse && (
                <div className="full-response">

                  <div className="response-label">
                    AI GENERATED
                  </div>

                  <pre>
                    {analysisResult}
                  </pre>

                </div>
              )}

            </div>

          </section>
        )}

      </main>

    </div>
  );
}

export default AnalyzeResume;