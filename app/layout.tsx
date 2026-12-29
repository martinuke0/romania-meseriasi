export const metadata = {
  title: 'Romania Meseriași',
  description: 'Booking platform for home trades in Romania',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  )
}