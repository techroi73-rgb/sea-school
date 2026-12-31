"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
const admissionFields = [
  ["Parent-Name", "Parent name"],
  ["Mobile-No", "Mobile number", "tel"],
  ["email", "Email", "email"],
  ["Childs-Name", "Child’s name"],
  ["dob", "Date of birth", "date"],
  ["Class", "Class"],
  ["Address", "Address"],
  ["Message", "Message"],
];
const officeFields = [
  ["name", "Name"],
  ["email", "Email", "email"],
  ["number", "Phone", "tel"],
  ["subject", "Subject"],
  ["message", "Message"],
];
export function Enquiry({ admissions = false }: { admissions?: boolean }) {
  const [busy, setBusy] = useState(false),
    [status, setStatus] = useState("");
  return (
    <form
      action={admissions ? "/forms/country" : "/forms/pagecontact"}
      method="post"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        setBusy(true);
        setStatus("Sending…");
        try {
          const body = new URLSearchParams();
          new FormData(form).forEach((v, k) => body.append(k, String(v)));
          const res = await fetch(form.action, {
            method: "POST",
            body,
            headers: { "X-Sea-Form": "1" },
          });
          if (res.status !== 204) throw Error();
          form.reset();
          setStatus("Thank you. Your message has been sent to the school.");
        } catch {
          setStatus(
            "We could not confirm delivery. Please call +91 79753 65727 or email seaschoolkrpuram49@gmail.com.",
          );
        } finally {
          setBusy(false);
        }
      }}
    >
      <h2>{admissions ? "Admission enquiry" : "Send a message"}</h2>
      {(admissions ? admissionFields : officeFields).map(
        ([key, label, type]) => (
          <label
            key={key}
            className={["Address", "Message"].includes(label) ? "full" : ""}
          >
            {label}
            {key === "Class" ? (
              <select name={key} required defaultValue="">
                <option value="">Select class</option>
                {[
                  "Nursery",
                  "LKG",
                  "UKG",
                  ...Array.from({ length: 10 }, (_, i) => "Class " + (i + 1)),
                ].map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            ) : label === "Message" ? (
              <textarea name={key} required maxLength={1500} />
            ) : (
              <input
                type={type ?? "text"}
                name={key}
                required
                pattern={type === "tel" ? "[0-9 +]{10,16}" : undefined}
                maxLength={180}
              />
            )}
          </label>
        ),
      )}
      <input type="hidden" name="form_botcheck" />
      <small>
        Details are sent to the school.{" "}
        <a href="/privacy.html">Privacy policy</a>
      </small>
      <button className="action primary" disabled={busy}>
        Send {admissions ? "enquiry" : "message"} <ArrowUpRight />
      </button>
      <output role="status">{status}</output>
    </form>
  );
}
