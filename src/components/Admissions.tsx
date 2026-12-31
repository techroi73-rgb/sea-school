import { Action, Heading } from "./UI";
import { Enquiry } from "./Enquiry";
import { Visit } from "./Sections";
import { Contacts } from "./Shell";
import { email } from "@/lib/identity";
export function Application() {
  return (
    <div className="split start">
      <div className="steps">
        <Heading label="Joining the school" title="Three steps to apply" />
        <ol>
          {[
            [
              "Make an enquiry",
              "Use the online form or visit the admissions office. A counsellor can answer questions about classes, fees and availability.",
            ],
            [
              "Register at school",
              "Collect the prospectus and return your registration form. Bring one recent colour passport photograph each of the parent and child, and a self-attested birth certificate.",
            ],
            [
              "Visit the campus",
              "Arrange a meeting with the principal by appointment. Complete admission by paying the prescribed fee by the date notified by the school.",
            ],
          ].map(([title, body]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
        <Action />
      </div>
      <div className="panel prose">
        <h2>Application checklist</h2>
        <ul>
          {[
            "Birth certificate copy",
            "Previous year’s report card for Class 1 onwards",
            "Caste certificate",
            "Income certificate",
            "Bank passbook copy",
            "Aadhaar card copy",
            "Transfer certificate",
            "Two passport-size photographs",
          ].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <Action to="school-policies" style="text">
          Check age requirements
        </Action>
      </div>
    </div>
  );
}

export function Office({ admission = false }: { admission?: boolean }) {
  return (
    <>
      <div className="split start">
        <Enquiry admissions={admission} />
        {admission ? (
          <div className="panel">
            <Heading label="Questions about admission?" title="School office" />
            <Contacts />
            <p className="my-4">
              Monday to Friday, 8.30 am to 4 pm
              <br />
              Saturday, 8.30 am to 1 pm
            </p>
            <Action to="admission-procedure" style="text">
              View the application checklist
            </Action>
          </div>
        ) : (
          <Visit compact />
        )}
      </div>
    </>
  );
}
export function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <table>
      <thead>
        <tr>
          {head.map((t) => (
            <th scope="col" key={t}>
              {t}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([a, b]) => (
          <tr key={a}>
            <th scope="row">{a}</th>
            <td>{b}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
export function Rules() {
  return (
    <div className="split start">
      <div>
        <h2>Minimum age for admission</h2>
        <p>Age is calculated as of 31 May of the admission year.</p>
        <Table
          head={["Class", "Minimum age"]}
          rows={[
            ["Nursery", "3 years"],
            ["LKG", "4 years"],
            ["UKG", "5 years"],
            ["Class 1", "6 years"],
          ]}
        />
      </div>
      <div className="prose panel">
        <h2>Attendance and promotion</h2>
        <p>
          Students need 75% attendance to take exams. Promotion is based on
          continuous and comprehensive evaluation.
        </p>
        <h2>Fee schedule</h2>
        <p>
          First-half fees are due by the first week of April and second-half
          fees by 10 September. Return bus fares depend on distance and are
          collected in June and November.
        </p>
      </div>
    </div>
  );
}
export function Terms() {
  return (
    <div className="split start prose">
      <div>
        <h2>Uniform schedule</h2>
        <Table
          head={["Day", "Uniform"]}
          rows={[
            ["Monday, Thursday & Friday", "Regular blue"],
            ["Tuesday & Wednesday", "Tracksuit"],
            ["Saturday", "White"],
          ]}
        />
        <ul>
          <li>
            Activity groups, NCC, Scouts and Guides wear their respective
            uniforms on Tuesdays only.
          </li>
          <li>
            Girls wear two plaits with black ribbons, switching to white ribbons
            for tracksuits and white uniforms. Boys must have short, regular
            haircuts and may not wear earrings.
          </li>
          <li>
            Keep nails trimmed. Watches, bangles, gold ornaments, expensive
            jewellery and fancy costumes are not allowed.
          </li>
        </ul>
      </div>
      <div className="panel">
        <h2>Daily responsibilities</h2>
        <ul>
          <li>Bring the school diary signed by a parent each day.</li>
          <li>
            Keep the classroom and grounds clean. Handle school equipment
            carefully and replace damaged items.
          </li>
          <li>
            Mobile phones and riding motor vehicles are prohibited for students.
          </li>
          <li>Stay home during contagious illness.</li>
          <li>
            Late arrival and early departure are not permitted. Only parents may
            collect children in an emergency during school hours.
          </li>
          <li>Make payments only when notified by school diary or circular.</li>
        </ul>
      </div>
    </div>
  );
}
export function Privacy() {
  return (
    <article className="prose reading">
      <h2>Contact and admission forms</h2>
      <p>
        When you submit a form, the website forwards your contact details and
        message to the school’s existing enquiry service. Admission enquiries
        also include your child’s name, date of birth, requested class and
        address. This website does not keep a separate database of submissions.
      </p>
      <h2>External services</h2>
      <p>
        Embedded maps and videos connect to Google Maps and YouTube. WhatsApp
        links open that service. These providers may process connection and
        usage information under their own privacy policies.
      </p>
      <h2>Questions about your information</h2>
      <a href={"mailto:" + email}>{email}</a>
    </article>
  );
}
