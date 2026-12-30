import { useLocation } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import { useSection } from '../content/ContentContext.jsx'

// "Page not found" screen.
export default function Page() {
  const { pathname } = useLocation()
  const s = useSection('not_found')
  return (
    <>
      <Seo title={s.title} description={s.text} path={pathname} noindex />
      <section className="wrap py-32">
        <h1 className="text-5xl font-bold sm:text-6xl">{s.title}</h1>
        <p className="mt-6 max-w-xl text-lg text-slate">{s.text}</p>
      </section>
    </>
  )
}
