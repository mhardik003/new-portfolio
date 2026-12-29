'use client'

import { useId, useState } from 'react'
import clsx from 'clsx'

// The ₹18 lakh example from chapter 6, one month of it. If those figures
// change, change these with them.
const groups = [
  {
    title: 'What you earn',
    lines: [
      {
        label: 'Basic',
        amount: 75000,
        note: 'The number everything else hangs off. PF, gratuity and usually HRA are a percentage of it. It’s fully taxed.',
      },
      {
        label: 'House Rent Allowance (HRA)',
        amount: 30000,
        note: 'Meant for rent. In the old tax regime, part of it is tax-free if you pay rent. In the new one, it’s just more salary.',
      },
      {
        label: 'Special allowance',
        amount: 31393,
        note: 'Not special. It’s whatever is left over after the other lines, there to make the total add up.',
      },
    ],
    total: ['Gross pay', 136393],
  },
  {
    title: 'What gets taken out',
    lines: [
      {
        label: 'Provident fund (PF)',
        amount: -9000,
        note: 'Still your money. 12% of Basic goes into a retirement account that paid 8.25% last year, and it’s hard to get at.',
      },
      {
        label: 'Income tax (TDS)',
        amount: -9902,
        note: 'Your employer’s estimate of your yearly tax, split over 12 months. If it’s too high, you get the rest back after filing your return.',
      },
      {
        label: 'Professional tax',
        amount: -200,
        note: 'A small state tax. Karnataka takes ₹200 a month, and ₹300 in February. Some states don’t charge it.',
      },
    ],
    total: ['Reaches your bank', 117291],
  },
  {
    title: 'In your CTC, but not on this payslip',
    lines: [
      {
        label: 'Employer’s PF',
        amount: 9000,
        note: 'Your employer matches your 12%. It’s yours, but it goes straight to your PF account, and part may go to a pension.',
      },
      {
        label: 'Gratuity',
        amount: 3608,
        note: 'A thank-you payment for staying. Leave before five years and you’ll normally get none of it.',
      },
      {
        label: 'Insurance premiums',
        amount: 1000,
        note: 'Pays for your group cover. Useful, but it stops when the job does.',
      },
    ],
  },
]

const inr = (n) => `${n < 0 ? '−' : ''}₹${Math.abs(n).toLocaleString('en-IN')}`

export function Payslip() {
  const [open, setOpen] = useState('Special allowance')
  const id = useId()

  return (
    <figure className="not-prose my-10 overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-700/60">
      <figcaption className="border-b border-zinc-200 bg-zinc-50 px-5 py-4 dark:border-zinc-700/60 dark:bg-zinc-800/40">
        <span className="block font-semibold text-zinc-800 dark:text-zinc-100">
          One month on an ₹18 lakh CTC
        </span>
        <span className="mt-0.5 block text-sm text-zinc-500 dark:text-zinc-400">
          New tax regime, Bengaluru. Tap any line.
        </span>
      </figcaption>
      {groups.map(({ title, lines, total }, g) => (
        <div
          key={title}
          className={clsx(
            'px-5 py-4',
            g > 0 && 'border-t border-zinc-200 dark:border-zinc-700/60',
          )}
        >
          <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            {title}
          </p>
          {lines.map(({ label, amount, note }, i) => {
            const isOpen = open === label
            const noteId = `${id}-${g}-${i}`
            return (
              <div key={label}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={noteId}
                  onClick={() => setOpen(isOpen ? null : label)}
                  className="group flex w-full items-baseline justify-between gap-4 rounded py-2 text-left text-sm outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                >
                  <span
                    className={clsx(
                      'underline decoration-dotted underline-offset-4 transition group-hover:decoration-teal-500',
                      isOpen
                        ? 'font-semibold text-teal-700 decoration-teal-500 dark:text-teal-400'
                        : 'text-zinc-700 decoration-zinc-400 dark:text-zinc-300 dark:decoration-zinc-500',
                    )}
                  >
                    {label}
                  </span>
                  <span className="shrink-0 tabular-nums text-zinc-800 dark:text-zinc-100">
                    {inr(amount)}
                  </span>
                </button>
                <p
                  id={noteId}
                  hidden={!isOpen}
                  className="mb-2 rounded-lg bg-teal-50 px-3 py-2 text-sm leading-6 text-zinc-700 dark:bg-teal-400/10 dark:text-zinc-200"
                >
                  {note}
                </p>
              </div>
            )
          })}
          {total && (
            <p className="mt-2 flex items-baseline justify-between gap-4 border-t border-zinc-200 pt-3 font-semibold text-zinc-900 dark:border-zinc-700 dark:text-zinc-50">
              <span>{total[0]}</span>
              <span className="tabular-nums">{inr(total[1])}</span>
            </p>
          )}
        </div>
      ))}
    </figure>
  )
}
