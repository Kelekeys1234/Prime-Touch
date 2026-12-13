import { Link } from 'react-router-dom'
import QuoteButton from '../components/QuoteButton.jsx'
import { EMAIL, EMAIL_LABEL, PHONE, PHONE_LABEL } from '../data/site.js'
import residential from '../assets/flyer-residential.jpg'
import commercial from '../assets/flyer-commercial.jpg'
import moving from '../assets/flyer-moving.jpg'
import lawnSnow from '../assets/flyer-lawn-snow.jpg'
import leaves from '../assets/flyer-leaves.jpg'
import heroArtwork from '../assets/primetouch-home-hero.jpeg'

const services = [
  { label: 'Residential Cleaning', title: <>Residential<br />Cleaning</>, image: residential, icon: '⌂' },
  { label: 'Commercial Cleaning', title: <>Commercial<br />Cleaning</>, image: commercial, icon: '▦' },
  { label: 'Moving Services', title: <>Moving<br />Services</>, image: moving, icon: '▰' },
  { label: 'Lawn Care and Snow Removal', title: <>Lawn Care &amp;<br />Snow Removal</>, image: lawnSnow, icon: '❋' },
]

const promises = [
  ['♧', <>ECO-FRIENDLY<br />PRODUCTS</>],
  ['⬡', <>RELIABLE<br />&amp; TRUSTED</>],
  ['♟', <>PROFESSIONAL<br />&amp; FRIENDLY TEAM</>],
  ['♥', <>CUSTOMER<br />SATISFACTION</>],
  ['◇', <>AFFORDABLE<br />RATES</>],
]

export default function Home() {
  return (
    <main className="flyer-site">
      <section className="flyer-hero flyer-hero-art">
        <h1 className="sr-only">Cleaning Services in Edmonton, Alberta</h1>
        <img
          src={heroArtwork}
          alt="PrimeTouch cleaning team working in a bright home"
          width="1024"
          height="1024"
          sizes="100vw"
          fetchPriority="high"
          decoding="async"
        />
      </section>

      <section className="home-local-copy">
        <div className="wrap">
          <h2>Trusted Cleaning &amp; Home Services in Edmonton</h2>
          <p>PRIMETOUCH Cleaning &amp; Home Services Ltd. helps make homes, workplaces and rental properties cleaner and more welcoming across Edmonton and surrounding communities. When comparing cleaning companies in Edmonton or searching for cleaning services near you, our team can discuss residential cleaning, deep cleaning, commercial cleaning and short-term rental turnovers to find an option suited to your space.</p>
          <p>We also offer moving-related cleaning and support, lawn care and snow removal. Tell us about your property and the service you need to request a quote.</p>
          <Link to="/services">Explore our Edmonton cleaning and home services</Link>
        </div>
      </section>

      <section className="flyer-services" aria-label="PrimeTouch cleaning services">
        <div className="flyer-tiles">
          {services.map((service, index) => (
            <Link className="flyer-tile" to="/services" reloadDocument key={index} aria-label={`Learn about ${service.label}`}>
              <span className="flyer-photo"><img src={service.image} alt={`${service.label} in Edmonton`} loading="lazy" /></span>
              <span className="flyer-symbol" aria-hidden="true">{service.icon}</span>
              <span className="flyer-tile-title">{service.title}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="flyer-promises" aria-label="Why choose PrimeTouch">
        {promises.map(([symbol, label]) => <div className="flyer-promise" key={symbol}><span>{symbol}</span><b>{label}</b></div>)}
      </section>

      <section className="flyer-contact">
        <img className="flyer-leaves" src={leaves} alt="Decorative green leaves" loading="lazy" />
        <QuoteButton className="flyer-quote"><span>☎</span><b>CONTACT US FOR A<br /><strong>FREE QUOTE</strong></b></QuoteButton>
        <div className="flyer-contact-details">
          <a href={`tel:${PHONE.replace(/-/g, '')}`}><span>☎</span> {PHONE_LABEL}</a>
          <a href={`mailto:${EMAIL}`}><span>✉</span> {EMAIL_LABEL}</a>
          <div><span>⌖</span> Edmonton &amp; Surrounding Areas</div>
        </div>
        <div className="flyer-contact-script">Clean<br />Care<br />Transform <b>♡</b></div>
      </section>

    </main>
  )
}
