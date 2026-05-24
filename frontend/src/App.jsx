import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Analyze from './pages/Analyze'
import Dashboard from './pages/Dashboard'
import About from './pages/About'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/analyze" element={<Analyze />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-6xl font-black text-slate-900 dark:text-white mb-3">404</h1>
              <p className="text-slate-500 mb-6">Page not found</p>
              <a href="/" className="btn-primary inline-flex">Go Home</a>
            </div>
          </div>
        } />
      </Routes>
    </div>
  )
}
