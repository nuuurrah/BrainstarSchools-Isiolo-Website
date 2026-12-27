import PageTitle from '../components/PageTitle.jsx'
import { about, school, staff, values } from '../data/site.js'

export default function About() {
  return (
    <>
      <PageTitle title="About our school">A school in {school.town}, for the families of {school.town}.</PageTitle>
      <section className="band split">
        <div><h2>Our story</h2><p>{about.story}</p></div>
        <div>
          <h3>Our mission</h3><p>{about.mission}</p>
          <h3>Our vision</h3><p>{about.vision}</p>
        </div>
      </section>
      <section className="band teal">
        <h2>Our values</h2>
        <dl className="values">
          {values.map((v) => <div key={v.name}><dt>{v.name}</dt><dd>{v.text}</dd></div>)}
        </dl>
      </section>
      <section className="band">
        <h2>Who to talk to</h2>
        <div className="grid">
          {staff.map((s) => <div key={s.role}><h3>{s.role}</h3><p>{s.text}</p></div>)}
        </div>
      </section>
    </>
  )
}
