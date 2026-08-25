import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ResumeUpload.css";

function ResumeUpload() {
  const navigate = useNavigate();

  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Please select a PDF file.");
      return;
    }

    setSelectedFile(file);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer.files[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Please select a PDF file.");
      return;
    }

    setSelectedFile(file);
  };

const handleContinue = () => {
  if (!selectedFile) return;

  navigate("/analysis", {
    state: {
      file: selectedFile,
    },
  });
};

  return (
    <div className="upload-page">

      {/* Navigation */}

      <header className="upload-navbar">
        <div
          className="upload-logo"
          onClick={() => navigate("/dashboard")}
        >
          SkillMatch <span>AI</span>
        </div>

        <button
          className="upload-back-button"
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </button>
      </header>


      {/* Main Content */}

      <main className="upload-main">

        <div className="upload-container">

          {/* Page heading */}

          <div className="upload-heading">

            <div className="upload-step-label">
              STEP 1 OF 2
            </div>

            <h1>Upload your resume</h1>

            <p>
              Start by uploading your resume. We'll compare your
              experience and skills with the job you're targeting.
            </p>

          </div>


          {/* Progress */}

          <div className="upload-progress">

            <div className="progress-step active">
              <span>1</span>
              <p>Resume</p>
            </div>

            <div className="progress-line"></div>

            <div className="progress-step">
              <span>2</span>
              <p>Job description</p>
            </div>

          </div>


          {/* Upload Area */}

          <div
            className={`upload-box ${
              isDragging ? "dragging" : ""
            } ${selectedFile ? "file-selected" : ""}`}

            onDragOver={(event) => {
              event.preventDefault();
              setIsDragging(true);
            }}

            onDragLeave={() => {
              setIsDragging(false);
            }}

            onDrop={handleDrop}
          >

            {!selectedFile ? (

              <>
                <div className="upload-icon">
                  ↑
                </div>

                <h2>Drop your resume here</h2>

                <p>
                  or choose a PDF file from your computer
                </p>

                <label className="browse-button">
                  Browse files

                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={handleFileChange}
                    hidden
                  />

                </label>

                <small>
                  PDF files only
                </small>
              </>

            ) : (

              <>
                <div className="file-icon">
                  PDF
                </div>

                <h2>{selectedFile.name}</h2>

                <p>
                  Your resume is ready to analyze.
                </p>

                <button
                  className="change-file-button"
                  onClick={() => setSelectedFile(null)}
                >
                  Choose another file
                </button>
              </>

            )}

          </div>


          {/* Continue */}

          <div className="upload-footer">

            <button
              className="continue-button"
              disabled={!selectedFile}
              onClick={handleContinue}
            >
              Continue
              <span>→</span>
            </button>

          </div>

        </div>

      </main>

    </div>
  );
}

export default ResumeUpload;