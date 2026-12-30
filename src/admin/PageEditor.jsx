import SectionEditor from './SectionEditor.jsx'
import ListEditor from './ListEditor.jsx'
import { alsoOn, collectionsSchema, sectionsSchema } from './schema.js'

export default function PageEditor({ page }) {
  return (
    <div>
      <h1 className="text-3xl font-bold">{page.label}</h1>
      {page.hint && <p className="mt-2 text-sm text-slate">{page.hint}</p>}
      {page.path && <a className="mt-2 inline-block text-sm font-semibold text-signal underline" href={page.path} target="_blank" rel="noopener noreferrer">View this page</a>}

      <div className="mt-8 space-y-3">
        {page.blocks.map((b, i) => {
          const isList = b.type === 'list'
          const label = isList ? collectionsSchema[b.key].label + ' (list)' : sectionsSchema[b.key].label
          const shared = alsoOn(page.id, b)
          return (
            <details key={b.type + b.key} open={i === (page.defaultOpen ?? 0) || undefined} className="border border-line bg-paper">
              <summary className="cursor-pointer select-none px-5 py-4 font-semibold">{label}</summary>
              <div className="border-t border-line p-5">
                {shared.length > 0 && <p className="mb-4 border-l-4 border-signal bg-mist px-4 py-2 text-sm">Shared: a change here also shows on {shared.join(', ')}.</p>}
                {isList ? <ListEditor collectionKey={b.key} /> : <SectionEditor sectionKey={b.key} />}
              </div>
            </details>
          )
        })}
      </div>
    </div>
  )
}
