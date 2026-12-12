import { FACULTIES } from "../data";

const EMPTY = "—";

function formatGender(gender) {
  if (gender === "male") return "ប្រុស";
  if (gender === "female") return "ស្រី";
  return EMPTY;
}

function formatDobWithAge(dob, age) {
  if (!dob) return EMPTY;
  if (age === null || age === undefined) return dob;
  return `${dob} (អាយុ: ${age} ឆ្នាំ)`;
}

function formatFaculty(facultyKey) {
  if (!facultyKey) return EMPTY;
  return FACULTIES[facultyKey]?.label ?? facultyKey;
}

function formatFileSize(bytes) {
  if (typeof bytes !== "number") return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function Summary({ data, photoPreview, partLabel, onReset }) {
  if (!data) return null;

  const rows = [
    { label: "១. ឈ្មោះជាអក្សរខ្មែរ", value: data.khmerName || EMPTY },
    { label: "២. ឈ្មោះជាអក្សរឡាតាំង", value: data.latinName || EMPTY },
    { label: "៣. ភេទ", value: formatGender(data.gender) },
    { label: "៤. ថ្ងៃខែឆ្នាំកំណើត", value: formatDobWithAge(data.dob, data.age) },
    { label: "៥. លេខទូរស័ព្ទ", value: data.phone || EMPTY },
    { label: "៦. អ៊ីមែល", value: data.email || EMPTY },
    { label: "៧. មហាវិទ្យាល័យ", value: formatFaculty(data.faculty) },
    { label: "៨. ជំនាញ", value: data.major || EMPTY },
    {
      label: "៩. រូបថត 4×6",
      value: data.photo
        ? `${data.photo.name} (${formatFileSize(data.photo.size)}, ${data.photo.type || "image"})`
        : EMPTY,
    },
    {
      label: "កាលបរិច្ឆេទបញ្ជូន",
      value: data.submittedAt
        ? new Date(data.submittedAt).toLocaleString()
        : EMPTY,
    },
  ];

  return (
    <section className="summary-card" aria-live="polite">
      <div className="summary-header">
        <div>
          <span className="summary-badge">{partLabel}</span>
          <h2>សេចក្តីសង្ខេបការចុះឈ្មោះ</h2>
          <p className="summary-subtitle">
            ការចុះឈ្មោះត្រូវបានកត់ត្រាដោយជោគជ័យ
          </p>
        </div>
        <div className="student-id-box">
          <span className="student-id-label">លេខសម្គាល់និស្សិត</span>
          <strong className="student-id-value">{data.studentId}</strong>
        </div>
      </div>

      {photoPreview && data.photo && (
        <div className="summary-photo-wrap">
          <img
            src={photoPreview}
            alt="រូបថតនិស្សិត"
            className="summary-photo"
          />
        </div>
      )}

      <dl className="summary-grid">
        {rows.map((row) => (
          <div className="summary-item" key={row.label}>
            <dt>{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>

      <details className="summary-json-details">
        <summary>មើលទិន្នន័យ JSON ដែលបានបញ្ជូន</summary>
        <pre className="summary-json">{JSON.stringify(data, null, 2)}</pre>
      </details>

      <div className="form-actions">
        <button type="button" className="btn-primary" onClick={onReset}>
          ចុះឈ្មោះនិស្សិតផ្សេងទៀត
        </button>
      </div>
    </section>
  );
}
