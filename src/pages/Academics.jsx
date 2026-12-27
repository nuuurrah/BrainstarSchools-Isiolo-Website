import PageTitle from '../components/PageTitle.jsx'
import { levels } from '../data/site.js'

export default function Academics() {
  return (
    <>
      <PageTitle title="Academics">Four stages, each building on the one before.</PageTitle>
      <section className="band stages">
        {levels.map((l) => (
          <article key={l.name}>
            <div><h2>{l.name}</h2><strong>{l.classes}</strong><p>{l.ages}</p></div>
            <div>
              <p>{l.text}</p>
              <ul className="tags">{l.subjects.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          </article>
        ))}
      </section>
    </>
  )
}
