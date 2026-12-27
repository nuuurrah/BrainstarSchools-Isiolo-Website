export default function PageTitle({ title, children }) {
  return (
    <section className="title band">
      <h1>{title}</h1>
      <p>{children}</p>
    </section>
  )
}
