import { useRef, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState(null);

  const fileInput = useRef(null);

  const selectFile = (selectedFile) => {
    if (!selectedFile) return;

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png"
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      setMessage("Please select a PDF, JPG or PNG file.");
      setFile(null);
      setResult(null);
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setMessage("File size must be less than 10 MB.");
      setFile(null);
      setResult(null);
      return;
    }

    setFile(selectedFile);
    setMessage("");
    setResult(null);
  };

  // Upload certificate to backend
  const handleScreening = async () => {
    if (!file) {
      setMessage("Please select a certificate first.");
      return;
    }

    try {
      setUploading(true);
      setMessage("Uploading your certificate...");
      setResult(null);

      const formData = new FormData();

      formData.append("certificate", file);

      const response = await axios.post(
        "http://localhost:5000/api/certificates/upload",
        formData
      );

      setResult(response.data.data);

      setMessage("Certificate uploaded successfully!");

    } catch (error) {
      console.error("Upload Error:", error);

      setMessage(
        error.response?.data?.message ||
        "Certificate upload failed. Please check your backend."
      );

    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="website">

      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="brand">
          <div className="brand-icon">◎</div>
          <span>certiscan<span className="brand-ai">.ai</span></span>
        </a>

        <div className="desktop-links">
          <a href="#screening">Try the screener</a>
          <a href="#how">How it works</a>
          <a href="#why">Why CertiScan</a>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {menuOpen && (
          <div className="mobile-menu">
            <a href="#screening" onClick={() => setMenuOpen(false)}>
              Try the screener
            </a>

            <a href="#how" onClick={() => setMenuOpen(false)}>
              How it works
            </a>

            <a href="#why" onClick={() => setMenuOpen(false)}>
              Why CertiScan
            </a>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section className="hero container" id="home">

        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot"></span>
            THE SCREENING DESK
          </div>

          <h1>
            A second set of eyes
            <span> for every certificate.</span>
          </h1>

          <p className="hero-description">
            Upload a document to see how CertiScan surfaces
            signals. It's built to support your judgment,
            not replace it.
          </p>

          <div className="hero-buttons">
            <a href="#screening" className="primary-button">
              Screen a certificate <span>→</span>
            </a>

            <a href="#how" className="secondary-button">
              See how it works ↓
            </a>
          </div>

          <div className="team-info">
            <div className="team-circles">
              <span>BD</span>
              <span>BM</span>
              <span>AW</span>
              <span>SP</span>
            </div>

            <p>
              Built by <strong>CertiScan Team</strong>
              <br />
              for document authenticity screening
            </p>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card">
            <div className="visual-top">
              <span>LIVE SCREENING</span>
              <span className="live-dot">● LIVE</span>
            </div>

            <div className="document-preview">
              <div className="document-seal">✦</div>
              <div className="document-title">
                CERTIFICATE
              </div>
              <div className="document-line"></div>
              <div className="document-line short"></div>
              <div className="document-line"></div>
              <div className="document-stamp">CERTISCAN</div>
            </div>

            <div className="visual-bottom">
              <span>AI-ASSISTED REVIEW</span>
              <span>LEVEL 03</span>
            </div>
          </div>

          <div className="floating-card">
            <span className="floating-icon">✓</span>
            <div>
              <strong>Smart screening</strong>
              <p>Multiple review layers</p>
            </div>
          </div>
        </div>
      </section>

      {/* SCREENING SECTION */}
      <section className="screening-section container" id="screening">

        <div className="section-label">
          <span>01</span> THE SCREENING DESK
        </div>

        <div className="screening-heading">
          <div>
            <h2>
              See what
              <span> you're really looking at.</span>
            </h2>
          </div>

          <p>
            CertiScan AI screens certificates for inconsistencies
            before they become costly decisions. Fast signals
            for the people responsible for getting it right.
          </p>
        </div>

        <div className="upload-panel">

          <div className="upload-panel-header">
            <span>STEP 01</span>
            <span className="private-label">♙ Private by design</span>
          </div>

          <h3>Add a document</h3>

          <div
            className="drop-area"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              selectFile(e.dataTransfer.files[0]);
            }}
          >
            <div className="cloud-icon">⇧</div>

            <h3>Drop a certificate here</h3>

            <p>or choose a file from your device</p>

            <input
              ref={fileInput}
              type="file"
              hidden
              accept=".pdf,.png,.jpg,.jpeg"
              onChange={(e) => selectFile(e.target.files[0])}
            />

            <button
              className="outline-button"
              onClick={() => fileInput.current.click()}
              disabled={uploading}
            >
              Choose file
            </button>

            <p className="file-hint">
              PDF, JPG or PNG · Maximum 10 MB
            </p>

            {file && (
              <div className="file-selected">
                <span>✓</span>
                {file.name}
              </div>
            )}

            {message && (
              <p className="upload-message">
                {message}
              </p>
            )}
          </div>

          <div className="upload-footer">
            <p>Your certificate is stored on the backend for this demo.</p>

            <button
              className="primary-button"
              onClick={handleScreening}
              disabled={uploading}
            >
              {uploading
                ? "Uploading..."
                : "Continue to screening →"}
            </button>
          </div>

          {/* UPLOAD RESULT */}
          {result && (
            <div className="upload-result">

              <h3>Certificate Upload Successful!</h3>

              <p>
                <strong>File Name:</strong> {result.originalName}
              </p>

              <p>
                <strong>File Type:</strong> {result.fileType}
              </p>

              <p>
                <strong>File Size:</strong>{" "}
                {(result.fileSize / 1024).toFixed(2)} KB
              </p>

              <p>
                <strong>Screening Status:</strong> {result.status}
              </p>

             <h4>Extracted Certificate Text</h4>

<pre style={{
  whiteSpace: "pre-wrap",
  background: "#f1f5f9",
  padding: "15px",
  borderRadius: "8px",
  color: "#222",
  maxHeight: "300px",
  overflowY: "auto"
}}>
  {result.extractedText || "No readable text found."}
</pre>
            </div>
          )}

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section container" id="how">

        <div className="section-label">
          <span>02</span> THE PROCESS
        </div>

        <h2 className="section-heading">
          Three layers.
          <span> One clearer picture.</span>
        </h2>

        <p className="section-description">
          Every certificate passes through multiple screening
          stages to identify potential warning signs.
        </p>

        <div className="process-grid">

          <div className="process-card">
            <span className="card-number">01 / INPUT</span>
            <div className="process-icon">↑</div>
            <h3>Document intake</h3>
            <p>
              Upload your certificate in PDF or image format
              for initial processing.
            </p>
          </div>

          <div className="process-card">
            <span className="card-number">02 / ANALYSIS</span>
            <div className="process-icon">⌕</div>
            <h3>AI screening</h3>
            <p>
              OCR and image analysis help identify inconsistencies
              and potential manipulation indicators.
            </p>
          </div>

          <div className="process-card">
            <span className="card-number">03 / REVIEW</span>
            <div className="process-icon">✓</div>
            <h3>Verification report</h3>
            <p>
              Review extracted information, screening signals
              and verification evidence.
            </p>
          </div>

        </div>
      </section>

      {/* WHY CERTISCAN */}
      <section className="why-section" id="why">
        <div className="container why-content">

          <div className="section-label">
            <span>03</span> WHY CERTISCAN
          </div>

          <h2>
            Better signals.
            <span> Better decisions.</span>
          </h2>

          <p>
            Certificate verification should be more than a
            visual check. CertiScan brings document analysis,
            consistency checks and trusted issuer verification
            together in one screening workflow.
          </p>

          <div className="feature-grid">

            <div className="feature">
              <span>01</span>
              <h3>OCR extraction</h3>
              <p>Extract important certificate information.</p>
            </div>

            <div className="feature">
              <span>02</span>
              <h3>Image analysis</h3>
              <p>Identify potential image manipulation signals.</p>
            </div>

            <div className="feature">
              <span>03</span>
              <h3>QR verification</h3>
              <p>Check QR information against trusted records.</p>
            </div>

            <div className="feature">
              <span>04</span>
              <h3>Digital verification</h3>
              <p>Support verification of trusted digital signatures.</p>
            </div>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-content">
          <a href="#home" className="brand">
            <div className="brand-icon">◎</div>
            <span>certiscan<span className="brand-ai">.ai</span></span>
          </a>

          <p>
            AI-powered certificate authenticity screening.
          </p>

          <span>© 2026 CertiScan AI. All rights reserved.</span>
        </div>
      </footer>

    </div>
  );
}

export default App;