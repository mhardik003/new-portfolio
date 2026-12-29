import { glossary } from '@/lib/glossary'

/** Every `<Term>` definition as one alphabetical list, from the same data. */
export function GlossaryList() {
  const entries = Object.entries(glossary).sort(([a], [b]) =>
    a.localeCompare(b),
  )

  return (
    <dl className="not-prose my-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
      {entries.map(([key, { name, meaning }]) => (
        <div key={key}>
          <dt className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">
            {key.split('_')[0]}{' '}
            <span className="font-normal text-zinc-500 dark:text-zinc-400">
              {name}
            </span>
          </dt>
          <dd className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
            {meaning}
          </dd>
        </div>
      ))}
    </dl>
  )
}
