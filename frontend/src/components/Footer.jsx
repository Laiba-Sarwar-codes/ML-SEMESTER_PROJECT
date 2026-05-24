import { Brain, Github } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-600 to-accent-500 flex items-center justify-center shadow-md">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-bold text-slate-900 dark:text-white text-sm">Bilingual Job Analyzer</p>
              <p className="text-xs text-slate-400">ML Semester Project</p>
            </div>
          </div>

          {/* Links */}
          <nav className="flex items-center gap-6 text-sm">
            {[
              { to: '/', label: 'Home' },
              { to: '/analyze', label: 'Analyze' },
              { to: '/dashboard', label: 'Dashboard' },
              { to: '/about', label: 'About' },
            ].map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className="text-slate-500 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400 transition-colors"
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Tech stack */}
          <div className="text-xs text-slate-400 text-center md:text-right">
            <p>mBERT · ANN · Agentic AI · FastAPI · React</p>
            <p className="mt-0.5">Machine Learning Fundamentals Semester Project</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
