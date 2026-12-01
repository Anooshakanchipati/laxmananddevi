import { motion } from 'framer-motion'
import weddingData from '../data/weddingData'
import EventCard from './EventCard'
import { sectionReveal } from './motion'

function EventsTimeline() {
  return (
    <motion.section
      className="celebrations section-pad"
      id="celebrations"
      aria-labelledby="celebrations-title"
      {...sectionReveal}
    >
      <div className="section-heading">
        <p className="eyebrow">{weddingData.wedding.shortDate}</p>
        <h2 id="celebrations-title">Wedding Timeline</h2>
      </div>
      <div className="timeline">
        {weddingData.events.map((event, index) => (
          <motion.div
            className="timeline__item"
            key={event.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: index * 0.08, duration: 0.55 }}
          >
            <span className="timeline__dot" aria-hidden="true" />
            <EventCard event={event} index={index} />
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}

export default EventsTimeline
