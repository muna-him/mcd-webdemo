import { useEffect } from 'react'
import { useLocation } from 'react-router'
import Header from '@/sections/Header'
import Footer from '@/sections/Footer'

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname])

  return (
    <>
      <Header />
      <main style={{ minHeight: '100vh' }}>{children}</main>
      <Footer />
    </>
  )
}
