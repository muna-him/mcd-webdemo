import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router'
import Layout from '@/components/Layout'
import AuthLayout from '@/components/AuthLayout'
import { Skeleton } from '@/components/ui/skeleton'
import Home from '@/pages/Home'
import About from '@/pages/About'
import Services from '@/pages/Services'
import Projects from '@/pages/Projects'
import PropertyDetail from '@/pages/PropertyDetail'
import Contact from '@/pages/Contact'
import Blog from '@/pages/Blog'
import BlogPost from '@/pages/BlogPost'
import FAQ from '@/pages/FAQ'
import Careers from '@/pages/Careers'
import Testimonials from '@/pages/Testimonials'
import Gallery from '@/pages/Gallery'
import Privacy from '@/pages/Privacy'
import Terms from '@/pages/Terms'
import NotFound from '@/pages/NotFound'

const Login = lazy(() => import('@/pages/Login'))
const AdminDashboard = lazy(() => import('@/pages/admin/Dashboard'))
const AdminUsers = lazy(() => import('@/pages/admin/Users'))
const AdminActivityLogs = lazy(() => import('@/pages/admin/ActivityLogs'))
const AdminMedia = lazy(() => import('@/pages/admin/Media'))
const AdminProperties = lazy(() => import('@/pages/admin/AdminProperties'))
const AdminPages = lazy(() => import('@/pages/admin/Pages'))
const AdminBlog = lazy(() => import('@/pages/admin/Blog'))
const AdminTestimonials = lazy(() => import('@/pages/admin/Testimonials'))
const AdminFAQs = lazy(() => import('@/pages/admin/FAQs'))
const AdminJobs = lazy(() => import('@/pages/admin/Jobs'))
const AdminLeads = lazy(() => import('@/pages/admin/Leads'))
const AdminGallery = lazy(() => import('@/pages/admin/GalleryAdmin'))

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[75vh] bg-obsidian px-4">
      <div className="space-y-4 w-full max-w-md">
        <Skeleton className="h-8 w-3/4 bg-white/10" />
        <Skeleton className="h-4 w-1/2 bg-white/10" />
        <Skeleton className="h-56 w-full rounded-2xl bg-white/10" />
      </div>
    </div>
  )
}

function AdminRoute({ children }: { children: React.ReactNode }) {
  return <AuthLayout><Suspense fallback={<PageLoader />}>{children}</Suspense></AuthLayout>
}

function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
        <Route path="/admin/users" element={<AdminRoute><AdminUsers /></AdminRoute>} />
        <Route path="/admin/activity-logs" element={<AdminRoute><AdminActivityLogs /></AdminRoute>} />
        <Route path="/admin/media" element={<AdminRoute><AdminMedia /></AdminRoute>} />
        <Route path="/admin/properties" element={<AdminRoute><AdminProperties /></AdminRoute>} />
        <Route path="/admin/pages" element={<AdminRoute><AdminPages /></AdminRoute>} />
        <Route path="/admin/blog" element={<AdminRoute><AdminBlog /></AdminRoute>} />
        <Route path="/admin/testimonials" element={<AdminRoute><AdminTestimonials /></AdminRoute>} />
        <Route path="/admin/faqs" element={<AdminRoute><AdminFAQs /></AdminRoute>} />
        <Route path="/admin/jobs" element={<AdminRoute><AdminJobs /></AdminRoute>} />
        <Route path="/admin/leads" element={<AdminRoute><AdminLeads /></AdminRoute>} />
        <Route path="/admin/gallery" element={<AdminRoute><AdminGallery /></AdminRoute>} />

        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<PropertyDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}

export default App
