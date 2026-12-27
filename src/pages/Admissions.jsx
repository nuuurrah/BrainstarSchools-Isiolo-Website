import EnquiryForm from '../components/EnquiryForm.jsx'
import PageTitle from '../components/PageTitle.jsx'
import { documents, faqs, steps } from '../data/site.js'

export default function Admissions() {
  return (
    <>
      <PageTitle title="Admissions">How to join, what to bring and who to ask.</PageTitle>
      <section className="band">
        <h2>Four steps to joining</h2>
        <ol className="grid steps">
          {steps.map((s) => <li key={s.name}><h3>{s.name}</h3><p>{s.text}</p></li>)}
        </ol>
      </section>
      <section className="band sun split">
        <div>
          <h2>What to bring</h2>
          <ul>{documents.map((d) => <li key={d}>{d}</li>)}</ul>
        </div>
        <div>
          <h2>Common questions</h2>
          {faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </div>
      </section>
      <section className="band">
        <h2>Send an enquiry</h2>
        <EnquiryForm />
      </section>
    </>
  )
}
