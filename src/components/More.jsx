/**
 * Detail a reader can skip: a native disclosure, closed by default.
 * It keeps the prose styles, so MDX tables and lists work inside it.
 */
export function More({ title, children }) {
  return (
    <details className="group my-6 rounded-2xl border border-zinc-200 px-5 dark:border-zinc-700/60">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-4 text-base font-semibold text-zinc-800 outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:text-zinc-100 [&::-webkit-details-marker]:hidden">
        {title}
        <span
          aria-hidden="true"
          className="text-xl leading-none text-teal-500 transition-transform group-open:rotate-45 motion-reduce:transition-none"
        >
          +
        </span>
      </summary>
      <div className="pb-5">{children}</div>
    </details>
  )
}
