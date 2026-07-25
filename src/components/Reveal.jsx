import useReveal from '../hooks/useReveal.js'

// Wraps any children in a fade-up-on-scroll animation.
export function Reveal({ children, className = '', delay = 0 }) {
  const ref = useReveal()
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

// The site's signature element: a topographic contour line, standing in
// for the hill terrain of the Nilgiris. Used as a section divider instead
// of a plain hairline rule.
export function ContourDivider({ flip = false }) {
  return (
    <div className={`w-full overflow-hidden leading-none ${flip ? 'rotate-180' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 1440 80" className="w-full h-16 md:h-20" preserveAspectRatio="none">
        <path
          d="M0 40 C 240 10, 480 70, 720 40 C 960 10, 1200 70, 1440 40 L1440 80 L0 80 Z"
          fill="none"
          stroke="#C9A455"
          strokeOpacity="0.25"
          strokeWidth="1"
        />
        <path
          d="M0 55 C 240 25, 480 85, 720 55 C 960 25, 1200 85, 1440 55"
          fill="none"
          stroke="#8BAE96"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
      </svg>
    </div>
  )
}
