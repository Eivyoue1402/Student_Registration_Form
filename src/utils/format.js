export function formatLatinName(text) {
  return String(text ?? "")
    .toUpperCase()
    .replace(/[^A-Z ]/g, "");
}

export function formatPhone(text) {
  const digits = String(text ?? "").replace(/\D/g, "");
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)} ${digits.slice(3)}`;
  return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
}

export function calcAge(dob) {
  if (!dob || typeof dob !== "string") return null;

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dob.trim());
  if (!match) {
    const parsed = new Date(dob);
    if (Number.isNaN(parsed.getTime())) return null;
    const today = new Date();
    let age = today.getFullYear() - parsed.getFullYear();
    const notYet =
      today.getMonth() < parsed.getMonth() ||
      (today.getMonth() === parsed.getMonth() &&
        today.getDate() < parsed.getDate());
    if (notYet) age -= 1;
    return age >= 0 ? age : null;
  }

  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const birth = new Date(year, month, day);

  if (
    Number.isNaN(birth.getTime()) ||
    birth.getFullYear() !== year ||
    birth.getMonth() !== month ||
    birth.getDate() !== day
  ) {
    return null;
  }

  const today = new Date();
  let age = today.getFullYear() - year;
  const notYet =
    today.getMonth() < month ||
    (today.getMonth() === month && today.getDate() < day);

  if (notYet) age -= 1;
  return age >= 0 ? age : null;
}

export function generateStudentId() {
  const year = new Date().getFullYear();
  const random = String(Math.floor(Math.random() * 10000)).padStart(4, "0");
  return `STU-${year}-${random}`;
}

export function buildPayload(values = {}) {
  const file =
    values.photo instanceof File && values.photo.name ? values.photo : null;

  return {
    studentId: generateStudentId(),
    khmerName: String(values.khmerName ?? "").trim(),
    latinName: formatLatinName(values.latinName ?? "")
      .replace(/\s+/g, " ")
      .trim(),
    gender: values.gender ? String(values.gender) : "",
    dob: values.dob ? String(values.dob) : "",
    age: calcAge(values.dob),
    phone: String(values.phone ?? "").replace(/\D/g, ""),
    email: String(values.email ?? "").trim(),
    faculty: values.faculty ? String(values.faculty) : "",
    major: values.major ? String(values.major) : "",
    photo: file
      ? {
          name: file.name,
          size: file.size,
          type: file.type,
        }
      : null,
    submittedAt: new Date().toISOString(),
  };
}
