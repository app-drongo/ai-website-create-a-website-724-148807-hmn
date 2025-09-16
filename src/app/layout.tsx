import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Example Tech App',
  description: 'Revolutionize your workflow with our innovative solution.',
  keywords: ['saas', 'software', 'technology', 'app', 'landing page'],
  openGraph: {
    title: 'Example Tech App',
    description: 'Revolutionize your workflow with our innovative solution.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>

        <main className="min-h-screen">
          {children}
        </main>

      </body>
    </html>
  )
}