import { useEffect, useRef, useState } from "react";
import { FACULTIES } from "./data";
import {
  buildPayload,
  calcAge,
  formatLatinName,
  formatPhone,
} from "./utils/format";
import Summary from "./components/Summary";

const INITIAL_FORM = {
  khmerName: "",
  latinName: "",
  gender: "",
  dob: "",
  phone: "",
  email: "",
  faculty: "",
  major: "",
  photo: null,
  agree: false,
};

export default function RegistrationFormState() {
  console.log("render");

  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle"); // idle | submitting | success
  const [submittedData, setSubmittedData] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);

  // useRef in Part A is strictly for focus management and resetting uncontrolled file input
  const khmerNameRef = useRef(null);
  const fileInputRef = useRef(null);
  const previewUrlRef = useRef(null);

  useEffect(() => {
    if (status === "idle") {
      khmerNameRef.current?.focus();
    }
  }, [status]);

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

  function handleChange(e) {
    const { name, type, value, checked, files } = e.target;

    if (type === "file") {
      const file = files?.[0] || null;
      updatePreview(file);
      setForm((prev) => ({
        ...prev,
        [name]: file,
      }));
      return;
    }

    setForm((prev) => {
      let nextValue = type === "checkbox" ? checked : value;

      if (name === "latinName") {
        nextValue = formatLatinName(nextValue);
      } else if (name === "phone") {
        nextValue = formatPhone(nextValue);
      }

      const nextForm = {
        ...prev,
        [name]: nextValue,
      };

      if (name === "faculty") {
        nextForm.major = "";
      }

      return nextForm;
    });
  }

  function handleRemovePhoto() {
    updatePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setForm((prev) => ({
      ...prev,
      photo: null,
    }));
  }

  function handleReset() {
    updatePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setForm(INITIAL_FORM);
    setSubmittedData(null);
    setStatus("idle");
    khmerNameRef.current?.focus();
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (status === "submitting") return;

    setStatus("submitting");
    const payload = buildPayload(form);
    await new Promise((r) => setTimeout(r, 1500));
    console.log("Part A (useState) JSON:", JSON.stringify(payload, null, 2));
    setSubmittedData(payload);
    setStatus("success");
  }

  if (status === "success" && submittedData) {
    return (
      <Summary
        data={submittedData}
        photoPreview={photoPreview}
        partLabel="ភាគ A (useState)"
        onReset={handleReset}
      />
    );
  }

  // Derived value calculated during render (not stored in separate state)
  const age = calcAge(form.dob);
  const availableMajors = form.faculty
    ? FACULTIES[form.faculty]?.majors ?? []
    : [];

  return (
    <form className="registration-form" onSubmit={handleSubmit} noValidate>
      <div className="form-header">
        <h2>ទម្រង់ចុះឈ្មោះនិស្សិតថ្មី</h2>
        <span className="mode-pill mode-state">ភាគ A · Controlled (useState)</span>
      </div>

      {/* ក. ព័ត៌មានផ្ទាល់ខ្លួន */}
      <fieldset className="form-section">
        <legend>ក. ព័ត៌មានផ្ទាល់ខ្លួន</legend>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="state-khmerName">១. ឈ្មោះជាអក្សរខ្មែរ</label>
            <input
              ref={khmerNameRef}
              id="state-khmerName"
              name="khmerName"
              type="text"
              placeholder="សុខ ដារា"
              value={form.khmerName}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="state-latinName">២. ឈ្មោះជាអក្សរឡាតាំង</label>
            <input
              id="state-latinName"
              name="latinName"
              type="text"
              placeholder="SOK DARA"
              value={form.latinName}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <span className="field-label">៣. ភេទ</span>
            <div className="radio-group" role="radiogroup" aria-label="ភេទ">
              <label className="radio-option" htmlFor="state-gender-male">
                <input
                  id="state-gender-male"
                  name="gender"
                  type="radio"
                  value="male"
                  checked={form.gender === "male"}
                  onChange={handleChange}
                />
                <span>ប្រុស</span>
              </label>
              <label className="radio-option" htmlFor="state-gender-female">
                <input
                  id="state-gender-female"
                  name="gender"
                  type="radio"
                  value="female"
                  checked={form.gender === "female"}
                  onChange={handleChange}
                />
                <span>ស្រី</span>
              </label>
            </div>
          </div>

          <div className="field">
            <label htmlFor="state-dob">
              ៤. ថ្ងៃខែឆ្នាំកំណើត{" "}
              {age !== null && (
                <span className="age-badge">(អាយុ: {age} ឆ្នាំ)</span>
              )}
            </label>
            <input
              id="state-dob"
              name="dob"
              type="date"
              value={form.dob}
              onChange={handleChange}
            />
          </div>
        </div>
      </fieldset>

      {/* ខ. ទំនាក់ទំនង */}
      <fieldset className="form-section">
        <legend>ខ. ទំនាក់ទំនង</legend>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="state-phone">៥. លេខទូរស័ព្ទ</label>
            <input
              id="state-phone"
              name="phone"
              type="tel"
              placeholder="012 345 678"
              value={form.phone}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="state-email">៦. អ៊ីមែល</label>
            <input
              id="state-email"
              name="email"
              type="email"
              placeholder="name@mail.com"
              value={form.email}
              onChange={handleChange}
            />
          </div>
        </div>
      </fieldset>

      {/* គ. ព័ត៌មានសិក្សា */}
      <fieldset className="form-section">
        <legend>គ. ព័ត៌មានសិក្សា</legend>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="state-faculty">៧. មហាវិទ្យាល័យ</label>
            <select
              id="state-faculty"
              name="faculty"
              value={form.faculty}
              onChange={handleChange}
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
            <label htmlFor="state-major">៨. ជំនាញ</label>
            <select
              id="state-major"
              name="major"
              value={form.major}
              onChange={handleChange}
            >
              <option value="">— ជ្រើសរើសជំនាញ —</option>
              {availableMajors.map((major) => (
                <option key={major} value={major}>
                  {major}
                </option>
              ))}
            </select>
          </div>
        </div>
      </fieldset>

      {/* ឃ. ឯកសារ */}
      <fieldset className="form-section">
        <legend>ឃ. ឯកសារ</legend>
        <div className="field">
          <label htmlFor="state-photo">៩. រូបថត 4×6 (PNG/JPG ≤ 2MB)</label>
          <div className="file-input-row">
            <input
              ref={fileInputRef}
              id="state-photo"
              name="photo"
              type="file"
              accept="image/*"
              onChange={handleChange}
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
              {form.photo && (
                <span className="photo-meta">
                  {form.photo.name} ({(form.photo.size / 1024).toFixed(1)} KB)
                </span>
              )}
            </div>
          )}
        </div>
      </fieldset>

      {/* ង. ការយល់ព្រម */}
      <fieldset className="form-section">
        <legend>ង. ការយល់ព្រម</legend>
        <div className="field">
          <label className="checkbox-option" htmlFor="state-agree">
            <input
              id="state-agree"
              name="agree"
              type="checkbox"
              checked={form.agree}
              onChange={handleChange}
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
