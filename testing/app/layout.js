import './globals.css'

export const metadata = {
  title: 'My Vercel App',
  description: 'Created with Gemini',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}