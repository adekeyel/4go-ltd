import { useSection } from '../content/ContentContext.jsx'

export default function Logo({ light = false, className = '' }) {
  const site = useSection('site')
  return (
    <img
      src={light ? site.logo_light : site.logo}
      alt={site.name}
      className={`h-10 w-auto select-none ${className}`}
      draggable="false"
    />
  )
}
