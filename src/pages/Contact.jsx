import EnquiryForm from '../components/EnquiryForm.jsx'
import PageTitle from '../components/PageTitle.jsx'
import { school } from '../data/site.js'

export default function Contact() {
  return (
    <>
      <PageTitle title="Contact us">Call, write or come and visit.</PageTitle>
      <section className="band split">
        <dl className="contact">
          <dt>Phone</dt><dd><a href={`tel:${school.phone.replace(/ /g, '')}`}>{school.phone}</a></dd>
          <dt>Email</dt><dd><a href={`mailto:${school.email}`}>{school.email}</a></dd>
          <dt>Address</dt><dd>{school.address}</dd>
          <dt>Office hours</dt><dd>{school.hours}</dd>
        </dl>
        <div><h2>Send an enquiry</h2><EnquiryForm /></div>
      </section>
    </>
  )
}
