import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import Header from '@/sections/Header'
import Footer from '@/sections/Footer'

export default function Layout({ children }: { children?: React.ReactNode }) {
  const location = useLocation()

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'instant' as ScrollBehavior })
  }, [location.pathname])

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" key={location.pathname} className="flex-1 min-w-0 animate-fade-in">
        {children ?? <Outlet />}
      </main>
      <Footer />
    </div>
  )
}
