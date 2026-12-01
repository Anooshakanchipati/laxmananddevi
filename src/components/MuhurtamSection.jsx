import { motion } from 'framer-motion'
import { sectionReveal } from './motion'
import weddingData from '../data/weddingData'

function MuhurtamSection() {
  const event = weddingData.events.find((item) => item.id === 'sumuhurtham')

  return (
    <motion.section
      className="muhurtam section-pad"
      id="muhurtam"
      aria-labelledby="muhurtam-title"
      {...sectionReveal}
    >
      <div className="mandala" aria-hidden="true">
        <span className="mandala__ring mandala__ring--outer" />
        <span className="mandala__ring mandala__ring--inner" />
        <span className="mandala__center">✦</span>
      </div>
      <div className="muhurtam__content">
        <p className="eyebrow">SUMUHURTHAM</p>
        <h2 id="muhurtam-title">{event.name}</h2>
        <p className="muhurtam__quote">{weddingData.wedding.note}</p>
        <span className="gold-rule" aria-hidden="true" />
        <p className="muhurtam__date">
          {weddingData.wedding.date}
          <span>{weddingData.wedding.timeDisplay}</span>
        </p>
        <p className="muhurtam__venue">
          {weddingData.venue.name}<br />
          {weddingData.wedding.nakshatram} · {weddingData.wedding.lagnam}
        </p>
      </div>
    </motion.section>
  )
}

export default MuhurtamSection
