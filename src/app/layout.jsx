import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'
import { Analytics } from '@vercel/analytics/react'

import '@/styles/tailwind.css'

const description =
  'Hardik Mittal is a software engineer at Stripe in Bengaluru with a background in computer vision and NLP research. Projects, papers and writing.'

export const metadata = {
  // Makes relative social and canonical URLs absolute.
  metadataBase: new URL('https://hardik-mittal.in'),
  title: {
    template: '%s - Hardik Mittal',
    default: 'Hardik Mittal - Software Engineer',
  },
  description,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="flex h-full bg-zinc-50 dark:bg-black">
        <Providers>
          <div className="flex w-full">
            <Layout>
              {children}
              <Analytics />
            </Layout>
          </div>
        </Providers>
      </body>
    </html>
  )
}
