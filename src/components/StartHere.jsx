import Link from 'next/link'

const BASE = '/articles/personal-finance-india'

// Situations rather than topics. Keep each to three links at most: the full
// chapter list is already in the sidebar.
const paths = [
  {
    when: 'I just got an offer',
    links: [
      ['What the letter really says', '/offer-letter'],
      ['₹18 lakh, down to the bank credit', '/worked-example'],
      ['Run your own numbers', '/calculator'],
    ],
  },
  {
    when: 'My payslip makes no sense',
    links: [
      ['Which parts are tax-free', '/salary-structuring'],
      ['Where the PF money goes', '/epf-eps-form-11'],
    ],
  },
  {
    when: 'I have to pick a tax regime',
    links: [
      ['Old or new, worked out', '/tax-regimes'],
      ['Compare both on your salary', '/calculator'],
    ],
  },
  {
    when: 'I’m thinking of resigning',
    links: [
      ['Clauses that cost money', '/offer-letter#25-clauses-that-cost-money'],
      [
        'What happens to your shares',
        '/equity-compensation#36-what-happens-when-you-leave',
      ],
      ['Gratuity and the five-year mark', '/epf-eps-form-11#710-gratuity'],
    ],
  },
  {
    when: 'I owe money on a card',
    links: [
      [
        'Why the balance won’t shrink',
        '/credit-cards-cibil#104-the-arithmetic',
      ],
      [
        'Which debt to clear first',
        '/loans-and-debt#117-paying-off-debt-efficiently',
      ],
    ],
  },
  {
    when: 'I have savings and no plan',
    links: [
      ['The emergency fund', '/first-principles#15-the-emergency-fund'],
      ['Investing, the boring way', '/investing'],
      ['Turn a goal into a monthly number', '/goals-and-planning'],
    ],
  },
]

export function StartHere() {
  return (
    <div className="not-prose my-8 grid gap-4 sm:grid-cols-2">
      {paths.map(({ when, links }) => (
        <section
          key={when}
          aria-label={when}
          className="rounded-2xl border border-zinc-200 p-5 dark:border-zinc-700/60"
        >
          <p className="font-semibold text-zinc-800 dark:text-zinc-100">
            {when}
          </p>
          <ul role="list" className="mt-3 space-y-1">
            {links.map(([label, path]) => (
              <li key={path}>
                <Link
                  href={BASE + path}
                  className="group flex gap-2 py-1 text-sm text-zinc-600 transition hover:text-teal-700 dark:text-zinc-300 dark:hover:text-teal-400"
                >
                  <span aria-hidden="true" className="text-teal-500">
                    →
                  </span>
                  <span className="group-hover:underline">{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
