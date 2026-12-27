export default function NewsList({ items }) {
  return (
    <div className="news">
      {items.map((n) => (
        <article key={n.slug}>
          <p className="date">{n.type}, {n.date}</p>
          <h3>{n.title}</h3>
          <p>{n.text}</p>
        </article>
      ))}
    </div>
  )
}
