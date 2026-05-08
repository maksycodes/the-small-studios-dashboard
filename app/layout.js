import './globals.css'

export const metadata = {
  title: 'The Small Studios — Business Intelligence Dashboard',
  description: 'Studio Booking, Occupancy and Revenue Intelligence Platform',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}