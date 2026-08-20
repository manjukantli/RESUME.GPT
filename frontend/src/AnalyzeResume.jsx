import { useState } from "react";

function AnalyzeResume() {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [message, setMessage] = useState("");
  const [analysisResult, setAnalysisResult] = useState("");

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a PDF resume.");
      return;
    }

    if (!jobDescription.trim()) {
      setMessage("Please enter a job description.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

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
        setMessage("Upload failed: " + uploadResult);
        return;
      }

      setMessage("Resume uploaded. Analyzing...");

      // Step 2: Send job description for AI analysis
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

      const analysisResult = await analysisResponse.text();

      if (analysisResponse.ok) {
        setAnalysisResult(analysisResult);
        setMessage("Analysis completed successfully!");
      } else {
        setMessage("Analysis failed: " + analysisResult);
      }
    } catch (error) {
      setMessage("Unable to connect to the backend.");
    }
  };

  return (
    <div>
      <h1>Analyze Resume</h1>

      <div>
        <label>Select Resume PDF</label>

        <br />

        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files[0])}
        />

        {file && <p>Selected file: {file.name}</p>}
      </div>

      <br />

      <div>
        <label>Job Description</label>

        <br />

        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the job description here..."
          rows="10"
          cols="50"
        />
      </div>

      <br />

      <button onClick={handleUpload}>
        Analyze Resume
      </button>

      {message && <p>{message}</p>}

      {analysisResult && (
        <div>
          <h2>Your SkillMatch Report</h2>
          <pre>{analysisResult}</pre>
        </div>
      )}
    </div>
  );
}

export default AnalyzeResume;