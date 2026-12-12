import { useState } from "react";
import RegistrationFormState from "./RegistrationFormState";
import RegistrationFormRef from "./RegistrationFormRef";
import "./App.css";

export default function App() {
  const [activeTab, setActiveTab] = useState("state");

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header-text">
          <span className="eyebrow">React 19 · Controlled vs Uncontrolled</span>
          <h1>ប្រព័ន្ធចុះឈ្មោះនិស្សិតថ្មី</h1>
          <p>
            លំហាត់អនុវត្ត៖ ប្រៀបធៀបការគ្រប់គ្រង Form ដោយ <code>useState</code> និង{" "}
            <code>useRef</code>
          </p>
        </div>

        <nav className="tab-bar" role="tablist" aria-label="ទម្រង់ចុះឈ្មោះ">
          <button
            type="button"
            role="tab"
            id="tab-state"
            aria-selected={activeTab === "state"}
            className={`tab-btn ${activeTab === "state" ? "active" : ""}`}
            onClick={() => setActiveTab("state")}
          >
            ភាគ A (State)
          </button>
          <button
            type="button"
            role="tab"
            id="tab-ref"
            aria-selected={activeTab === "ref"}
            className={`tab-btn ${activeTab === "ref" ? "active" : ""}`}
            onClick={() => setActiveTab("ref")}
          >
            ភាគ B (Ref)
          </button>
        </nav>
      </header>

      <main className="app-main">
        {activeTab === "state" ? (
          <RegistrationFormState />
        ) : (
          <RegistrationFormRef />
        )}
      </main>
    </div>
  );
}
