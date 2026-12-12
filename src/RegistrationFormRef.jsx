import { useEffect, useRef, useState } from "react";
import { FACULTIES } from "./data";
import {
  buildPayload,
  calcAge,
  formatLatinName,
  formatPhone,
} from "./utils/format";
import Summary from "./components/Summary";

export default function RegistrationFormRef() {
  console.log("Part B (useRef) render");

  // Only status, submittedData, and photoPreview (allowed by B-08 & B-09) use state.
  // Zero React state is used for any of the 10 form input values.
  const [status, setStatus] = useState("idle"); // idle | submitting | success
  const [submittedData, setSubmittedData] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);

  const formRef = useRef(null);
  const khmerNameRef = useRef(null);
  const latinNameRef = useRef(null);
  const dobRef = useRef(null);
  const phoneRef = useRef(null);
  const emailRef = useRef(null);
  const facultyRef = useRef(null);
  const majorRef = useRef(null);
  const photoRef = useRef(null);
  const agreeRef = useRef(null);
  const ageRef = useRef(null);
  const previewUrlRef = useRef(null);
  const renderCountRef = useRef(0);

  // Track renders without causing re-renders (B-11)
  useEffect(() => {
    renderCountRef.current += 1;
    console.log("Part B total committed renders:", renderCountRef.current);
  });

  // Autofocus on initial mount and when returning to form
  useEffect(() => {
    if (status === "idle") {
      khmerNameRef.current?.focus();
    }
  }, [status]);

  // Revoke object URL on unmount
  useEffect(() => {
    return () => {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
    };
  }, []);

  function updatePreview(file) {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
    if (file) {
      const nextUrl = URL.createObjectURL(file);
      previewUrlRef.current = nextUrl;
      setPhotoPreview(nextUrl);
    } else {
      setPhotoPreview(null);
    }
  }

  function updateMajorOptions(facultyKey) {
    const majorSelect = majorRef.current;
    if (!majorSelect) return;

    majorSelect.innerHTML = "";

    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "— ជ្រើសរើសជំនាញ —";
    majorSelect.appendChild(defaultOption);

    const majors =
      facultyKey && FACULTIES[facultyKey] ? FACULTIES[facultyKey].majors : [];

    majors.forEach((major) => {
      const option = document.createElement("option");
      option.value = major;
      option.textContent = major;
      majorSelect.appendChild(option);
    });

    majorSelect.value = "";
  }

  function handleLatinInput(e) {
    e.target.value = formatLatinName(e.target.value);
  }

  function handlePhoneInput(e) {
    e.target.value = formatPhone(e.target.value);
  }

  function handleDobInput(e) {
    const age = calcAge(e.target.value);
    if (ageRef.current) {
      ageRef.current.textContent = age !== null ? `(អាយុ: ${age} ឆ្នាំ)` : "";
    }
  }

  function handleFacultyChange(e) {
    updateMajorOptions(e.target.value);
  }

  function handlePhotoChange(e) {
    const file = e.target.files?.[0] || null;
    updatePreview(file);
  }

  function handleRemovePhoto() {
    if (photoRef.current) {
      photoRef.current.value = "";
    }
    updatePreview(null);
  }

  function handleReset() {
    formRef.current?.reset();
    updatePreview(null);
    updateMajorOptions("");
    if (ageRef.current) {
      ageRef.current.textContent = "";
    }
    setSubmittedData(null);
    setStatus("idle");
    khmerNameRef.current?.focus();
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (status === "submitting") return;

    const formEl = formRef.current;
    const rawValues = {
      khmerName: khmerNameRef.current?.value ?? "",
      latinName: latinNameRef.current?.value ?? "",
      gender: formEl?.elements?.gender?.value ?? "",
      dob: dobRef.current?.value ?? "",
      phone: phoneRef.current?.value ?? "",
      email: emailRef.current?.value ?? "",
      faculty: facultyRef.current?.value ?? "",
      major: majorRef.current?.value ?? "",
      photo: photoRef.current?.files?.[0] ?? null,
      agree: Boolean(agreeRef.current?.checked),
    };

    setStatus("submitting");
    const payload = buildPayload(rawValues);
    await new Promise((r) => setTimeout(r, 1500));
    console.log("Part B (useRef) JSON:", JSON.stringify(payload, null, 2));
    setSubmittedData(payload);
    setStatus("success");
  }

  if (status === "success" && submittedData) {
    return (
      <Summary
        data={submittedData}
        photoPreview={photoPreview}
        partLabel="ភាគ B (useRef)"
        onReset={handleReset}
      />
    );
  }

  return (
    <form
      ref={formRef}
      className="registration-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="form-header">
        <h2>ទម្រង់ចុះឈ្មោះនិស្សិតថ្មី</h2>
        <span className="mode-pill mode-ref">ភាគ B · Uncontrolled (useRef)</span>
      </div>

      {/* ក. ព័ត៌មានផ្ទាល់ខ្លួន */}
      <fieldset className="form-section">
        <legend>ក. ព័ត៌មានផ្ទាល់ខ្លួន</legend>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="ref-khmerName">១. ឈ្មោះជាអក្សរខ្មែរ</label>
            <input
              ref={khmerNameRef}
              id="ref-khmerName"
              name="khmerName"
              type="text"
              placeholder="សុខ ដារា"
              defaultValue=""
            />
          </div>

          <div className="field">
            <label htmlFor="ref-latinName">២. ឈ្មោះជាអក្សរឡាតាំង</label>
            <input
              ref={latinNameRef}
              id="ref-latinName"
              name="latinName"
              type="text"
              placeholder="SOK DARA"
              defaultValue=""
              onInput={handleLatinInput}
            />
          </div>

          <div className="field">
            <span className="field-label">៣. ភេទ</span>
            <div className="radio-group" role="radiogroup" aria-label="ភេទ">
              <label className="radio-option" htmlFor="ref-gender-male">
                <input
                  id="ref-gender-male"
                  name="gender"
                  type="radio"
                  value="male"
                  defaultChecked={false}
                />
                <span>ប្រុស</span>
              </label>
              <label className="radio-option" htmlFor="ref-gender-female">
                <input
                  id="ref-gender-female"
                  name="gender"
                  type="radio"
                  value="female"
                  defaultChecked={false}
                />
                <span>ស្រី</span>
              </label>
            </div>
          </div>

          <div className="field">
            <label htmlFor="ref-dob">
              ៤. ថ្ងៃខែឆ្នាំកំណើត{" "}
              <span ref={ageRef} className="age-badge"></span>
            </label>
            <input
              ref={dobRef}
              id="ref-dob"
              name="dob"
              type="date"
              defaultValue=""
              onInput={handleDobInput}
            />
          </div>
        </div>
      </fieldset>

      {/* ខ. ទំនាក់ទំនង */}
      <fieldset className="form-section">
        <legend>ខ. ទំនាក់ទំនង</legend>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="ref-phone">៥. លេខទូរស័ព្ទ</label>
            <input
              ref={phoneRef}
              id="ref-phone"
              name="phone"
              type="tel"
              placeholder="012 345 678"
              defaultValue=""
              onInput={handlePhoneInput}
            />
          </div>

          <div className="field">
            <label htmlFor="ref-email">៦. អ៊ីមែល</label>
            <input
              ref={emailRef}
              id="ref-email"
              name="email"
              type="email"
              placeholder="name@mail.com"
              defaultValue=""
            />
          </div>
        </div>
      </fieldset>

      {/* គ. ព័ត៌មានសិក្សា */}
      <fieldset className="form-section">
        <legend>គ. ព័ត៌មានសិក្សា</legend>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="ref-faculty">៧. មហាវិទ្យាល័យ</label>
            <select
              ref={facultyRef}
              id="ref-faculty"
              name="faculty"
              defaultValue=""
              onChange={handleFacultyChange}
            >
              <option value="">— ជ្រើសរើសមហាវិទ្យាល័យ —</option>
              {Object.entries(FACULTIES).map(([key, { label }]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="ref-major">៨. ជំនាញ</label>
            <select
              ref={majorRef}
              id="ref-major"
              name="major"
              defaultValue=""
            >
              <option value="">— ជ្រើសរើសជំនាញ —</option>
            </select>
          </div>
        </div>
      </fieldset>

      {/* ឃ. ឯកសារ */}
      <fieldset className="form-section">
        <legend>ឃ. ឯកសារ</legend>
        <div className="field">
          <label htmlFor="ref-photo">៩. រូបថត 4×6 (PNG/JPG ≤ 2MB)</label>
          <div className="file-input-row">
            <input
              ref={photoRef}
              id="ref-photo"
              name="photo"
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
            />
            {photoPreview && (
              <button
                type="button"
                className="btn-danger-outline"
                onClick={handleRemovePhoto}
              >
                លុបរូប
              </button>
            )}
          </div>
          {photoPreview && (
            <div className="photo-preview-box">
              <img
                src={photoPreview}
                alt="មើលរូបថតជាមុន"
                className="photo-preview"
              />
            </div>
          )}
        </div>
      </fieldset>

      {/* ង. ការយល់ព្រម */}
      <fieldset className="form-section">
        <legend>ង. ការយល់ព្រម</legend>
        <div className="field">
          <label className="checkbox-option" htmlFor="ref-agree">
            <input
              ref={agreeRef}
              id="ref-agree"
              name="agree"
              type="checkbox"
              defaultChecked={false}
            />
            <span>១០. ខ្ញុំបញ្ជាក់ថាព័ត៌មានខាងលើពិតត្រឹមត្រូវ</span>
          </label>
        </div>
      </fieldset>

      <div className="form-actions">
        <button
          type="submit"
          className="btn-primary"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "កំពុងចុះឈ្មោះ..." : "ចុះឈ្មោះ"}
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={handleReset}
          disabled={status === "submitting"}
        >
          សម្អាត
        </button>
      </div>
    </form>
  );
}
