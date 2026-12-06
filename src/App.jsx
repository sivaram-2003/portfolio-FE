import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { RoleProvider } from './context/RoleContext'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import About from './pages/About'
import Contact from './pages/Contact'
import ScrollProgress from './components/ui/ScrollProgress'

function App() {
  return (
    <Router>
      <RoleProvider>
        <div className="min-h-screen bg-dark-950 text-white relative">
          {/* Background gradient orbs - will use role color */}
          <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
            <div 
              className="absolute -top-40 -left-40 w-80 h-80 rounded-full blur-[120px] transition-colors duration-700"
              style={{ backgroundColor: 'var(--role-color, #8B5CF6)', opacity: 0.15 }}
            />
            <div 
              className="absolute top-1/3 -right-40 w-96 h-96 rounded-full blur-[150px] transition-colors duration-700"
              style={{ backgroundColor: 'var(--role-color, #8B5CF6)', opacity: 0.1 }}
            />
            <div className="absolute -bottom-40 left-1/4 w-72 h-72 bg-accent-500/10 rounded-full blur-[100px]" />
          </div>
          
          {/* Grid pattern */}
          <div className="fixed inset-0 grid-pattern pointer-events-none -z-10 opacity-40" />
          
          {/* Scroll progress */}
          <ScrollProgress />
          
          {/* Navigation */}
          <Navbar />
          
          {/* Main content */}
          <main>
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/:roleSlug" element={<Home />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/projects/:slug" element={<ProjectDetail />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </AnimatePresence>
          </main>
          
          {/* Footer */}
          <Footer />
        </div>
      </RoleProvider>
    </Router>
  )
}

export default App
