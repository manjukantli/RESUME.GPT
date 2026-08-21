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
    matchPercentageText.match(/\d+/)?.[0] || "";

  const matchingSkillsList = convertToList(matchingSkills);
  const missingSkillsList = convertToList(missingSkills);
  const improvementSuggestionsList =
    convertToList(improvementSuggestions);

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

      // Step 2: Analyze resume against job description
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
      setMessage(
        "Unable to connect to the backend. Please make sure the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="analyze-page">

      {/* Header */}

      <header className="analyze-header">

        <div className="analyze-brand">
          <div className="brand-icon">S</div>
          <span>SKILL MATCH AI</span>
        </div>

        <div className="analyze-header-label">
          RESUME INTELLIGENCE
        </div>

      </header>

      {/* Main Content */}

      <main className="analyze-main">

        <section className="analyze-intro">

          <p className="eyebrow">
            AI-POWERED RESUME ANALYSIS
          </p>

          <h1>
            Discover how well your
            <span> resume matches the role.</span>
          </h1>

          <p>
            Upload your resume and compare it against a
            target job description to uncover your strengths,
            skill gaps and opportunities for improvement.
          </p>

        </section>

        {/* Input Area */}

        <section className="analysis-workspace">

          {/* Resume */}

          <div className="analysis-input-card">

            <div className="card-heading">

              <span className="step-number">
                01
              </span>

              <div>
                <h2>
                  Upload your resume
                </h2>

                <p>
                  PDF format only
                </p>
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
                  <strong>
                    {file.name}
                  </strong>

                  <span>
                    PDF selected successfully
                  </span>
                </>
              ) : (
                <>
                  <strong>
                    Select your resume
                  </strong>

                  <span>
                    Click here to choose a PDF file
                  </span>
                </>
              )}

            </label>

          </div>

          {/* Job Description */}

          <div className="analysis-input-card">

            <div className="card-heading">

              <span className="step-number">
                02
              </span>

              <div>
                <h2>
                  Add job description
                </h2>

                <p>
                  Paste the target role description
                </p>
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

        {/* Analyze Action */}

        <section className="analyze-action">

          <button
            className="analyze-button"
            onClick={handleUpload}
            disabled={loading}
          >
            {loading
              ? "Analyzing your resume..."
              : "Analyze Resume"}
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

        {/* Report */}

        {analysisResult && (
          <section className="analysis-report">

            <div className="report-heading">

              <div>
                <p className="eyebrow">
                  ANALYSIS COMPLETE
                </p>

                <h2>
                  Your SKILL MATCH AI Report
                </h2>
              </div>

              {matchPercentage && (
                <div className="report-score">
                  <span>
                    {matchPercentage}%
                  </span>

                  <small>
                    MATCH
                  </small>
                </div>
              )}

            </div>

            {/* Summary */}

            {resumeSummary && (
              <div className="report-card">

                <h3>
                  Resume Summary
                </h3>

                <p>
                  {resumeSummary}
                </p>

              </div>
            )}

            {/* Skills */}

            <div className="report-grid">

              {matchingSkillsList.length > 0 && (
                <div className="report-card">

                  <h3>
                    Matching Skills
                  </h3>

                  <div className="skill-list">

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

              {missingSkillsList.length > 0 && (
                <div className="report-card">

                  <h3>
                    Missing Skills
                  </h3>

                  <div className="skill-list">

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

            {improvementSuggestionsList.length > 0 && (
              <div className="report-card">

                <h3>
                  Improvement Suggestions
                </h3>

                <ol className="suggestion-list">

                  {improvementSuggestionsList.map(
                    (suggestion, index) => (
                      <li key={index}>
                        {suggestion}
                      </li>
                    )
                  )}

                </ol>

              </div>
            )}

            {/* Raw response */}

            <details className="raw-response">

              <summary>
                View AI Response
              </summary>

              <pre>
                {analysisResult}
              </pre>

            </details>

          </section>
        )}

      </main>

    </div>
  );
}

export default AnalyzeResume;