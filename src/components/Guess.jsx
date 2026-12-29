'use client'

import { useId, useState } from 'react'
import clsx from 'clsx'

/**
 * A question the reader answers before the chapter does.
 *
 *   <Guess question="..." options={['A', 'B', 'C']} answer={2}>
 *     The explanation, shown after any choice.
 *   </Guess>
 *
 * `answer` is the index of the right option. The explanation stays in the HTML
 * while hidden, so search engines and in-page links still see it.
 */
export function Guess({ question, options, answer, children }) {
  const [picked, setPicked] = useState(null)
  const id = useId()
  const answered = picked !== null

  return (
    <div className="not-prose my-10 rounded-2xl border border-teal-500/30 bg-teal-50/50 p-5 sm:p-6 dark:border-teal-400/20 dark:bg-teal-400/5">
      <p className="text-xs font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-400">
        Take a guess
      </p>
      <p
        id={id}
        className="mt-2 text-lg font-semibold leading-7 text-zinc-800 dark:text-zinc-100"
      >
        {question}
      </p>
      <div
        role="group"
        aria-labelledby={id}
        className="mt-4 grid gap-2 sm:grid-cols-3"
      >
        {options.map((option, i) => {
          const isRight = answered && i === answer
          const isWrongPick = i === picked && i !== answer
          return (
            <button
              key={option}
              type="button"
              aria-pressed={i === picked}
              onClick={() => setPicked(i)}
              className={clsx(
                'rounded-lg border px-4 py-2.5 text-left text-sm font-medium outline-none transition focus-visible:ring-2 focus-visible:ring-teal-500',
                isRight &&
                  'border-teal-500 bg-teal-500 text-zinc-900 dark:border-teal-400',
                isWrongPick &&
                  'border-zinc-400 text-zinc-500 line-through dark:border-zinc-500 dark:text-zinc-400',
                !isRight &&
                  !isWrongPick &&
                  'border-zinc-200 bg-white text-zinc-700 hover:border-teal-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:border-teal-400',
              )}
            >
              {option}
            </button>
          )
        })}
      </div>
      <div aria-live="polite">
        <div
          hidden={!answered}
          className="mt-5 space-y-3 text-base leading-7 text-zinc-600 dark:text-zinc-300 [&_a]:font-semibold [&_a]:text-teal-700 [&_a]:underline dark:[&_a]:text-teal-400 [&_strong]:font-semibold [&_strong]:text-zinc-800 dark:[&_strong]:text-zinc-100"
        >
          <p className="font-semibold text-zinc-800 dark:text-zinc-100">
            {picked === answer ? 'You got it.' : `It’s “${options[answer]}”.`}
          </p>
          {children}
        </div>
      </div>
    </div>
  )
}
