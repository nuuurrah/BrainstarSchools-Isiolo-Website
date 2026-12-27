import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Academics from './pages/Academics.jsx'
import SchoolLife from './pages/SchoolLife.jsx'
import Admissions from './pages/Admissions.jsx'
import News from './pages/News.jsx'
import Contact from './pages/Contact.jsx'
import { school } from './data/site.js'

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      {school.showSampleNotice && (
        <p className="notice">Sample website: names, dates and contacts are placeholders.</p>
      )}
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/school-life" element={<SchoolLife />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/news" element={<News />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="*"
            element={
              <section className="band">
                <h1>Page not found</h1>
                <p><Link to="/">Go to the home page</Link></p>
              </section>
            }
          />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
