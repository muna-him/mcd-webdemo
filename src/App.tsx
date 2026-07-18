import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router'
import Layout from '@/components/Layout'
import AuthLayout from '@/components/AuthLayout'
import { Skeleton } from '@/components/ui/skeleton'

const Home = lazy(() => import('@/pages/Home'))
const About = lazy(() => import('@/pages/About'))
const Services = lazy(() => import('@/pages/Services'))
const Projects = lazy(() => import('@/pages/Projects'))
const PropertyDetail = lazy(() => import('@/pages/PropertyDetail'))
const Contact = lazy(() => import('@/pages/Contact'))
const Blog = lazy(() => import('@/pages/Blog'))
const BlogPost = lazy(() => import('@/pages/BlogPost'))
const FAQ = lazy(() => import('@/pages/FAQ'))
const Careers = lazy(() => import('@/pages/Careers'))
const Testimonials = lazy(() => import('@/pages/Testimonials'))
const Gallery = lazy(() => import('@/pages/Gallery'))
const Login = lazy(() => import('@/pages/Login'))
const NotFound = lazy(() => import('@/pages/NotFound'))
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
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="space-y-4 w-full max-w-md">
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-64 w-full" />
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
        <Route
          path="*"
          element={
            <Layout>
              <Suspense fallback={<PageLoader />}>
                <Routes>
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
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </Layout>
          }
        />
      </Routes>
    </Suspense>
  )
}

export default App
