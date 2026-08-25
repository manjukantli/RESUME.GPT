import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Analysis.css";

function Analysis() {
  const navigate = useNavigate();
  const location = useLocation();

  const file = location.state?.file;

  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const maxCharacters = 5000;

  const handleJobDescriptionChange = (event) => {
    const value = event.target.value;

    if (value.length <= maxCharacters) {
      setJobDescription(value);
    }

    setMessage("");
  };

  const handleAnalyze = async () => {
    if (!file) {
      setMessage("Resume file is missing. Please upload your resume again.");
      return;
    }

    if (!jobDescription.trim()) {
      setMessage("Please enter the job description.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      /*
       * STEP 1
       * Upload resume
       */

      const formData = new FormData();

      formData.append("file", file);

      const uploadResponse = await fetch(
        "http://localhost:8080/api/resume/upload",
        {
          method: "POST",

          headers: {
            Authorization: `Bearer ${token}`,
          },

          body: formData,
        }
      );

      const uploadResult = await uploadResponse.text();

      if (!uploadResponse.ok) {
        setMessage(
          "Resume upload failed: " + uploadResult
        );

        return;
      }

      /*
       * STEP 2
       * Ask Gemini to analyze resume
       */

      const analysisResponse = await fetch(
        "http://localhost:8080/api/ai/analyze",
        {
          method: "POST",

          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },

          body: JSON.stringify(jobDescription),
        }
      );

      const result = await analysisResponse.text();

      if (!analysisResponse.ok) {
        setMessage(
          "Analysis failed: " + result
        );

        return;
      }

      /*
       * STEP 3
       * Send Gemini result to result page
       */

      navigate("/result", {
        state: {
          analysisResult: result,
        },
      });

    } catch (error) {
      console.error(error);

      setMessage(
        "Unable to connect to the backend. Please make sure the backend is running."
      );

    } finally {
      setLoading(false);
    }
  };

  /*
   * If the user directly opens /analysis
   * without uploading a resume first.
   */

  if (!file) {
    return (
      <div className="analysis-page">

        <header className="analysis-navbar">

          <div
            className="analysis-logo"
            onClick={() => navigate("/dashboard")}
          >
            SkillMatch <span>AI</span>
          </div>

        </header>

        <main className="analysis-main">

          <div className="analysis-container">

            <div className="analysis-heading">

              <div className="analysis-step-label">
                RESUME REQUIRED
              </div>

              <h1>Upload your resume first</h1>

              <p>
                We need your resume before we can compare
                your skills with a target job description.
              </p>

              <button
                className="analysis-primary-button"
                onClick={() => navigate("/upload")}
              >
                Upload Resume
                <span>→</span>
              </button>

            </div>

          </div>

        </main>

      </div>
    );
  }

  return (
    <div className="analysis-page">

      {/* Navbar */}

      <header className="analysis-navbar">

        <div
          className="analysis-logo"
          onClick={() => navigate("/dashboard")}
        >
          SkillMatch <span>AI</span>
        </div>

        <button
          className="analysis-back-button"
          onClick={() => navigate("/upload")}
        >
          ← Back
        </button>

      </header>


      {/* Main */}

      <main className="analysis-main">

        <div className="analysis-container">

          {/* Heading */}

          <div className="analysis-heading">

            <div className="analysis-step-label">
              STEP 2 OF 2
            </div>

            <h1>Tell us about the job</h1>

            <p>
              Paste the job description you're applying for.
              We'll compare it with your resume and identify
              where you match and where you can improve.
            </p>

          </div>


          {/* Progress */}

          <div className="analysis-progress">

            <div className="analysis-progress-step completed">

              <span>✓</span>

              <p>Resume</p>

            </div>

            <div className="analysis-progress-line active"></div>

            <div className="analysis-progress-step active">

              <span>2</span>

              <p>Job description</p>

            </div>

          </div>


          {/* Selected Resume */}

          <div className="resume-selected">

            <div className="resume-selected-icon">
              PDF
            </div>

            <div>

              <span className="resume-selected-label">
                RESUME
              </span>

              <p>
                {file.name}
              </p>

            </div>

            <div className="resume-check">
              ✓
            </div>

          </div>


          {/* Job Description */}

          <section className="job-description-section">

            <div className="job-description-header">

              <h2>Target job description</h2>

              <p>
                Include the skills, responsibilities and
                requirements from the job posting.
              </p>

            </div>


            <div className="textarea-wrapper">

              <textarea
                value={jobDescription}
                onChange={handleJobDescriptionChange}
                placeholder="Paste the job description here..."
                maxLength={maxCharacters}
                disabled={loading}
              />

              <div className="character-count">
                {jobDescription.length} / {maxCharacters}
              </div>

            </div>

          </section>


          {/* Actions */}

          <div className="analysis-actions">

            <button
              className="analysis-secondary-button"
              onClick={() => navigate("/upload")}
              disabled={loading}
            >
              ← Back
            </button>


            <button
              className="analysis-primary-button"
              disabled={
                loading ||
                !jobDescription.trim()
              }
              onClick={handleAnalyze}
            >

              {loading ? (
                <>
                  <span className="analysis-spinner"></span>
                  Analyzing...
                </>
              ) : (
                <>
                  Analyze Resume
                  <span>→</span>
                </>
              )}

            </button>

          </div>


          {/* Message */}

          {message && (
            <div className="analysis-message">
              {message}
            </div>
          )}

        </div>

      </main>

    </div>
  );
}

export default Analysis;