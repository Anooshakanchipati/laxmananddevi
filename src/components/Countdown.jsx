import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import weddingData from '../data/weddingData'
import { sectionReveal } from './motion'

const units = [
  ['days', 'DAYS'],
  ['hours', 'HOURS'],
  ['minutes', 'MINUTES'],
  ['seconds', 'SECONDS'],
]

function getTimeLeft(targetDate) {
  if (!targetDate) return null
  const difference = new Date(targetDate).getTime() - Date.now()
  if (!Number.isFinite(difference)) return null
  if (difference <= 0) return { passed: true }

  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  }
}

function Countdown() {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(weddingData.wedding.dateTimeLocal))
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!weddingData.wedding.dateTimeLocal || timeLeft?.passed) return undefined
    const timerId = window.setInterval(() => {
      setTimeLeft(getTimeLeft(weddingData.wedding.dateTimeLocal))
    }, 1000)
    return () => window.clearInterval(timerId)
  }, [timeLeft?.passed])

  return (
    <motion.section
      className="countdown section-pad"
      id="countdown"
      aria-labelledby="countdown-title"
      {...sectionReveal}
    >
      <div className="section-heading">
        <p className="eyebrow">THE MOMENT IS GETTING CLOSER</p>
        <h2 id="countdown-title">Counting Down to Forever</h2>
      </div>
      {timeLeft?.passed ? (
        <p className="countdown__passed" aria-live="polite">THE DAY HAS ARRIVED</p>
      ) : timeLeft ? (
        <div className="countdown__grid" role="timer" aria-label="Time remaining until the wedding">
          {units.map(([key, label]) => (
            <div className="countdown__unit" key={key}>
              <motion.span
                className="countdown__value"
                key={timeLeft[key]}
                initial={reduceMotion ? false : { opacity: 0.5, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.25 }}
              >
                {String(timeLeft[key]).padStart(2, '0')}
              </motion.span>
              <span className="countdown__label">{label}</span>
            </div>
          ))}
        </div>
      ) : (
        <p className="countdown__placeholder">
          A date to look forward to <span>— add the wedding date in the invitation details.</span>
        </p>
      )}
    </motion.section>
  )
}

export default Countdown
