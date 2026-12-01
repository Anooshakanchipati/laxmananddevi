import { motion } from 'framer-motion'
import { ArrowUpRight, MapPin } from 'lucide-react'
import weddingData from '../data/weddingData'
import { sectionReveal } from './motion'

function VenueSection() {
  return (
    <motion.section
      className="venues section-pad"
      id="venue"
      aria-labelledby="venues-title"
      {...sectionReveal}
    >
      <div className="section-heading">
        <p className="eyebrow">WE HOPE YOU CAN JOIN US</p>
        <h2 id="venues-title">VENUE</h2>
        <p>We look forward to celebrating with you.</p>
      </div>
      <div className="venues__list">
        <article className="venue-row">
          <span className="venue-row__event">WEDDING</span>
          <div className="venue-row__details">
            <h3>{weddingData.venue.name}</h3>
            <p>{weddingData.venue.address}</p>
          </div>
          {weddingData.venue.mapUrl ? (
              <a href={weddingData.venue.mapUrl} target="_blank" rel="noopener noreferrer" className="venue-row__map">
                <MapPin size={15} aria-hidden="true" /> <span>VIEW LOCATION</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ) : (
              <button type="button" className="venue-row__map venue-row__map--disabled" disabled>
                <MapPin size={15} aria-hidden="true" /> <span>VIEW LOCATION</span>
              </button>
            )}
        </article>
      </div>
    </motion.section>
  )
}

export default VenueSection
