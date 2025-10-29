import React, { useState } from "react";
import ImageUploader from "./components/ImageUploader";
import RegistrationForm from "./components/RegistrationForm";
import ImageVerify from './components/ImageVerify';
import ClassChoose from './components/ClassChoose';
function App() {
 // name state lifted so both components can use it
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [prCardNumber, setPrCardNumber] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [email, setEmail] = useState('')
  const [phoneFull, setPhoneFull] = useState('')
  // move formId to App so ImageVerify can access it
  const [formId, setFormId] = useState(() => `FORM_${Date.now()}`)
  const [submissionId, setSubmissionId] = useState(null)
  const [lastPayload, setLastPayload] = useState(null)

  // image state lifted so form can include the hosted URL
  const [clearFrontUrl, setClearFrontUrl] = useState(null);
  const [imageVerified, setImageVerified] = useState(false);
  
  const handleImageUpload = (uploadedUrl) => {
    setClearFrontUrl(uploadedUrl);
    // reset verification state when a new image is uploaded or removed
    setImageVerified(false);
  };

  const [selectedCourse, setSelectedCourse] = useState(null)

  return (
    <div style={{ padding: 20 }}>
      <h1>Registration System</h1>

      <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>

        <div style={{ flex: 1 }}>
          <div style={{ marginTop: 20 }}>
            <ClassChoose selectedCourseId={selectedCourse?.id} onSelect={(c) => setSelectedCourse(c)} />
        </div>

          <RegistrationForm
            clearFrontUrl={clearFrontUrl}
            setFormSubmitted={setFormSubmitted}
            selectedCourse={selectedCourse}
            setLastPayload={setLastPayload}
          />
        </div>

        <div style={{ width: 360 }}>
          <h3>PR Card Upload / Verify</h3>
          <ImageUploader onUpload={handleImageUpload} />

          {/* ImageVerify sits under the uploader and is always available once form is submitted */}
          {formSubmitted && <div style={{ marginTop: 12 }}>
            <ImageVerify
              imageUrl={clearFrontUrl}
              lastPayload={lastPayload}
              onVerified={(ok, result) => setImageVerified(!!ok)}
            />
          </div>}
          
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "40px",
    fontFamily: "Arial, sans-serif",
  },
};

export default App;
