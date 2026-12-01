import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Leaf, MapPin, Minus, Plus } from 'lucide-react'
import weddingData from '../data/weddingData'

function EventCard({ event, index }) {
  const [expanded, setExpanded] = useState(false)
  const reduceMotion = useReducedMotion()
  const titleId = `event-${event.id}-title`

  return (
    <article className={`event ${expanded ? 'event--expanded' : ''}`}>
      <button
        className="event__toggle"
        type="button"
        aria-expanded={expanded}
        aria-controls={`event-${event.id}-details`}
        onClick={() => setExpanded((value) => !value)}
      >
        <span className="event__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        <span className="event__heading">
          <span className="event__name" id={titleId}>{event.name}</span>
          <span className="event__date">{event.date}</span>
          <span className="event__time">{event.time}</span>
          <span className="event__summary">
            {event.description}
            {event.id === 'reception' && (
              <> · {weddingData.venue.name} · {weddingData.venue.address}</>
            )}
            {event.id === 'sumuhurtham' && (
              <> · {weddingData.wedding.nakshatram} · {weddingData.wedding.lagnam}</>
            )}
          </span>
        </span>
        <span className="event__icon" aria-hidden="true">
          {expanded ? <Minus size={17} /> : <Plus size={17} />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            className="event__details"
            id={`event-${event.id}-details`}
            role="region"
            aria-labelledby={titleId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.32, ease: 'easeInOut' }}
          >
            <p className="event__description">{event.description}</p>
            <dl className="event__info">
              <div><dt>TIME</dt><dd>{event.time}</dd></div>
              <div><dt>VENUE</dt><dd>{event.location || weddingData.venue.name}</dd></div>
              <div><dt>ADDRESS</dt><dd>{weddingData.venue.address}</dd></div>
              {event.id === 'sumuhurtham' && <div><dt>NAKSHATRAM</dt><dd>{weddingData.wedding.nakshatram}</dd></div>}
              {event.id === 'sumuhurtham' && <div><dt>LAGNAM</dt><dd>{weddingData.wedding.lagnam}</dd></div>}
            </dl>
            {event.dressCode && (
              <div className="event__dress-code">
                <Leaf size={16} aria-hidden="true" />
                <p>
                  <span className="event__dress-code-label">DRESS CODE</span>
                  <span className="event__dress-code-value">{event.dressCode}</span>
                </p>
              </div>
            )}
            {weddingData.venue.mapUrl ? (
              <a className="text-link" href={weddingData.venue.mapUrl} target="_blank" rel="noopener noreferrer">
                <MapPin size={15} aria-hidden="true" /> VIEW LOCATION <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ) : (
              <span className="text-link text-link--disabled" aria-label="Map link to be added">
                <MapPin size={15} aria-hidden="true" /> MAP TO BE ADDED
              </span>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  )
}

export default EventCard
