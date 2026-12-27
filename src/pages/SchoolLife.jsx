import Icon from '../components/Icon.jsx'
import PageTitle from '../components/PageTitle.jsx'
import { activities, day } from '../data/site.js'

export default function SchoolLife() {
  return (
    <>
      <PageTitle title="School life">Clubs, games and what a normal day looks like.</PageTitle>
      <section className="band">
        <h2>Clubs and games</h2>
        <div className="grid three">
          {activities.map((a) => (
            <div key={a.name}><Icon name={a.icon} /><h3>{a.name}</h3><p>{a.when}</p></div>
          ))}
        </div>
      </section>
      <section className="band teal">
        <h2>A day at school</h2>
        <ol className="day">
          {day.map(([time, what]) => <li key={time}><strong>{time}</strong>{what}</li>)}
        </ol>
      </section>
    </>
  )
}
