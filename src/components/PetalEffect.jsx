import { useReducedMotion } from 'framer-motion'

const particles = [
  ['p1', 'calc(50% - 115px)', '-42px', '0.05s'],
  ['p2', 'calc(50% - 72px)', '38px', '0.18s'],
  ['p3', 'calc(50% - 24px)', '-58px', '0.1s'],
  ['p4', 'calc(50% + 24px)', '55px', '0.24s'],
  ['p5', 'calc(50% + 70px)', '-36px', '0.12s'],
  ['p6', 'calc(50% + 112px)', '28px', '0.2s'],
]

function PetalEffect({ active }) {
  const reduceMotion = useReducedMotion()
  if (!active || reduceMotion) return null

  return (
    <div className="opening__petals" aria-hidden="true">
      {particles.map(([id, left, drift, delay]) => (
        <span
          className={`opening__particle ${id}`}
          key={id}
          style={{
            '--particle-left': left,
            '--particle-drift': drift,
            '--particle-delay': delay,
          }}
        />
      ))}
    </div>
  )
}

export default PetalEffect
