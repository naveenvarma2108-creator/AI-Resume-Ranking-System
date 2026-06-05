import React, { useState } from "react";
import axios from "axios";

function UploadResume() {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const uploadResume = async () => {
    if (!file) {
      alert("Please select a resume PDF");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);
    formData.append("job_description", jobDescription);

    try {
      setLoading(true);

      const response = await axios.post(
         "http://localhost:5000/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setResult(response.data);
    } catch (error) {
      console.error("Upload Error:", error);

      if (error.response) {
        alert("Server Error: " + JSON.stringify(error.response.data));
      } else {
        alert("Cannot connect to Flask server");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>AI Resume Ranking System</h1>

      <input
        type="file"
        accept=".pdf"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <br />
      <br />

      <textarea
        rows="6"
        cols="60"
        placeholder="Enter Job Description"
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
      />

      <br />
      <br />

      <button onClick={uploadResume}>
        {loading ? "Uploading..." : "Upload Resume"}
      </button>

      {result && (
        <div
          style={{
            marginTop: "20px",
            padding: "20px",
            border: "1px solid #ccc",
          }}
        >
          <h2>Results</h2>

          <p>
            <strong>File Name:</strong> {result.file_name}
          </p>

          <p>
            <strong>Match Score:</strong> {result.match_score}%
          </p>

          <p>
            <strong>Resume Preview:</strong>
          </p>

          <textarea
            rows="8"
            cols="80"
            value={result.resume_preview}
            readOnly
          />
        </div>
      )}
    </div>
  );
}

export default UploadResume;