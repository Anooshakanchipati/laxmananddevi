import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import weddingData from '../data/weddingData'
import PetalEffect from './PetalEffect'

function OpeningReveal({ onOpen }) {
  const [isOpening, setIsOpening] = useState(false)
  const [showPanels, setShowPanels] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const timers = useRef([])

  useEffect(() => () => {
    timers.current.forEach((timer) => window.clearTimeout(timer))
  }, [])

  const openInvitation = () => {
    if (isOpening || isOpen) return
    setIsOpening(true)

    if (reduceMotion) {
      onOpen()
      setIsOpen(true)
      return
    }

    timers.current = [
      window.setTimeout(() => setShowPanels(true), 360),
      window.setTimeout(onOpen, 620),
      window.setTimeout(() => setIsOpen(true), 1850),
    ]
  }

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.section
          key="invitation-opening"
          className="opening"
          aria-label="Wedding invitation opening"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <motion.div
            className="opening__content"
            animate={isOpening ? { opacity: 0, scale: 0.98, y: -4 } : { opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.36, ease: 'easeOut' }}
          >
            <motion.img
              className="opening__ganesha"
              src="/images/lord-ganesha.jpeg"
              alt="Lord Ganesha"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={isOpening ? { opacity: 0, scale: 0.95 } : { opacity: 1, scale: 1 }}
              transition={{ delay: reduceMotion ? 0 : 0.08, duration: reduceMotion ? 0 : 0.7, ease: 'easeOut' }}
            />
            <motion.p
              className="opening__blessing"
              lang="en"
              initial={reduceMotion ? false : { opacity: 0, y: -6 }}
              animate={isOpening ? { opacity: 0 } : { opacity: 1 }}
              transition={{ delay: reduceMotion ? 0 : 0.15, duration: reduceMotion ? 0 : 0.65 }}
            >
              {weddingData.wedding.blessing}
            </motion.p>

            <motion.button
              className="button button--outline opening__button open-invitation"
              type="button"
              onClick={openInvitation}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={isOpening ? { opacity: 0 } : { opacity: 1, y: 0 }}
              transition={{ delay: reduceMotion ? 0 : 0.45, duration: reduceMotion ? 0 : 0.6 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              whileHover={reduceMotion || isOpening ? undefined : { y: -1 }}
            >
              OPEN INVITATION
            </motion.button>
          </motion.div>

          {showPanels && !reduceMotion && (
            <>
              <div className="opening__panels" aria-hidden="true">
                <motion.div
                  className="opening__panel opening__panel--left"
                  initial={{ x: 0 }}
                  animate={{ x: '-101%' }}
                  transition={{ duration: 1.18, delay: 0.16, ease: [0.77, 0, 0.18, 1] }}
                />
                <motion.div
                  className="opening__panel opening__panel--right"
                  initial={{ x: 0 }}
                  animate={{ x: '101%' }}
                  transition={{ duration: 1.18, delay: 0.16, ease: [0.77, 0, 0.18, 1] }}
                />
              </div>
              <PetalEffect active />
            </>
          )}
        </motion.section>
      )}
    </AnimatePresence>
  )
}

export default OpeningReveal
