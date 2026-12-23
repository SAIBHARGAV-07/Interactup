import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function ButtonLink({ children, to, className = '', ...props }) {
  return (
    <Link className={`button-link ${className}`.trim()} to={to} {...props}>
      {children}
      <ArrowUpRight aria-hidden="true" size={17} strokeWidth={2} />
    </Link>
  )
}

export default ButtonLink
