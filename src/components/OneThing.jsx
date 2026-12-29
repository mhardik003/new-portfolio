'use client'

import { useState } from 'react'

/**
 * The single action a page asks for. `children` says what to do and why.
 * With a plain-text `message`, it also offers that message to copy and send.
 */
export function OneThing({ title, message, children }) {
  const [status, setStatus] = useState('Copy message')

  async function copy() {
    try {
      await navigator.clipboard.writeText(message)
      setStatus('Copied')
    } catch {
      setStatus('Select the text to copy')
    }
    setTimeout(() => setStatus('Copy message'), 2500)
  }

  return (
    <div className="not-prose my-10 rounded-2xl border border-zinc-200 p-5 sm:p-6 dark:border-zinc-700/60">
      <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
        Do this one thing
      </p>
      <p className="mt-2 text-lg font-semibold text-zinc-800 dark:text-zinc-100">
        {title}
      </p>
      <div className="mt-2 text-base leading-7 text-zinc-600 dark:text-zinc-300 [&_a]:font-semibold [&_a]:text-teal-700 [&_a]:underline dark:[&_a]:text-teal-400">
        {children}
      </div>
      {message && (
        <>
          <blockquote className="mt-4 whitespace-pre-line rounded-lg bg-zinc-100 px-4 py-3 text-sm leading-6 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100">
            {message}
          </blockquote>
          <button
            type="button"
            onClick={copy}
            className="mt-4 rounded-full bg-teal-500 px-4 py-1.5 text-sm font-medium text-zinc-900 outline-none transition hover:bg-teal-400 focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-900"
          >
            <span aria-live="polite">{status}</span>
          </button>
        </>
      )}
    </div>
  )
}
