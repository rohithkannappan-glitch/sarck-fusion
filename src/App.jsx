import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppFloat from './components/WhatsAppFloat.jsx'
import BackToTop from './components/BackToTop.jsx'
import NewsletterPopup from './components/NewsletterPopup.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Products from './pages/Products.jsx'
import Order from './pages/Order.jsx'
import Blog from './pages/Blog.jsx'
import BlogPost from './pages/BlogPost.jsx'
import Reviews from './pages/Reviews.jsx'
import KnowledgeHub from './pages/KnowledgeHub.jsx'
import Gallery from './pages/Gallery.jsx'
import Contact from './pages/Contact.jsx'

const TITLES = {
  '/': 'Sarck Fusion | Together We Grow, Together We Prosper',
  '/about': 'About Us | Sarck Fusion',
  '/products': 'Products | Sarck Fusion',
  '/order': 'Place an Order | Sarck Fusion',
  '/blog': 'Blog | Sarck Fusion',
  '/reviews': 'Reviews | Sarck Fusion',
  '/knowledge-hub': 'Knowledge Hub | Sarck Fusion',
  '/gallery': 'Gallery | Sarck Fusion',
  '/contact': 'Contact | Sarck Fusion',
}

function ScrollAndTitleManager() {
  const location = useLocation()
  useEffect(() => {
    document.title = TITLES[location.pathname] || 'Sarck Fusion'
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
  }, [location.pathname])
  return null
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-ink">
      <ScrollAndTitleManager />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/order" element={<Order />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/knowledge-hub" element={<KnowledgeHub />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloat />
      <BackToTop />
      <NewsletterPopup />
    </div>
  )
}
