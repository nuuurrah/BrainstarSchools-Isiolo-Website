import { useState } from 'react'
import NewsList from '../components/NewsList.jsx'
import PageTitle from '../components/PageTitle.jsx'
import { news } from '../data/site.js'

export default function News() {
  const [type, setType] = useState('All')
  return (
    <>
      <PageTitle title="News and events">What has been happening, and what is coming up.</PageTitle>
      <section className="band">
        <div className="filter">
          {[['All', 'All'], ['News', 'News'], ['Event', 'Events']].map(([value, label]) => (
            <button key={value} aria-pressed={type === value} onClick={() => setType(value)}>{label}</button>
          ))}
        </div>
        <NewsList items={news.filter((n) => type === 'All' || n.type === type)} />
      </section>
    </>
  )
}
