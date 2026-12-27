import { Link } from 'react-router-dom'
import HeroScene from '../components/HeroScene.jsx'
import NewsList from '../components/NewsList.jsx'
import { levels, news, school, values } from '../data/site.js'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>{school.tagline}</h1>
          <p>{school.intro}</p>
          <p className="actions">
            <Link className="btn" to="/admissions">Apply for a place</Link>
            <Link className="btn quiet" to="/contact">Plan a visit</Link>
          </p>
        </div>
        <HeroScene />
      </section>

      <section className="band">
        <h2>From playgroup to Grade 9</h2>
        <div className="levels">
          {levels.map((l) => (
            <Link key={l.name} to="/academics">
              <h3>{l.name}</h3>
              <strong>{l.classes}</strong>
              <p>{l.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="band teal">
        <h2>What we care about</h2>
        <dl className="values">
          {values.map((v) => <div key={v.name}><dt>{v.name}</dt><dd>{v.text}</dd></div>)}
        </dl>
      </section>

      <section className="band">
        <div className="row">
          <h2>News and events</h2>
          <Link to="/news">See all news</Link>
        </div>
        <NewsList items={news.slice(0, 3)} />
      </section>

      <section className="band sun">
        <div className="row">
          <h2>Come and see the school for yourself</h2>
          <Link className="btn" to="/contact">Plan a visit</Link>
        </div>
      </section>
    </>
  )
}
