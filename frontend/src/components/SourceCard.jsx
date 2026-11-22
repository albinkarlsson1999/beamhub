import { Link } from 'react-router-dom'
import './SourceCard.css'

function SourceCard({ title, description, icon: Icon, accent, to, disabled = false }) {
  const style = accent ? { '--accent': accent } : undefined

  const content = (
    <>
      {Icon && <Icon className="source-card__icon" aria-hidden="true" />}
      <h3 className="source-card__title">{title}</h3>
      <p className="source-card__description">{description}</p>
      {disabled && <span className="source-card__badge">Coming soon</span>}
    </>
  )

  if (disabled) {
    return (
      <div className="source-card source-card--disabled" style={style} aria-disabled="true">
        {content}
      </div>
    )
  }

  if (to?.startsWith('http')) {
    return (
      <a href={to} className="source-card" style={style}>
        {content}
      </a>
    )
  }

  if (title === 'Settings') {
    style.width = '50%'
  }

  return (
    <Link to={to} className="source-card" style={style}>
      {content}
    </Link>
  )
}

export default SourceCard