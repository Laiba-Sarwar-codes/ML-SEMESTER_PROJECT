import AnalyzerForm from '../components/AnalyzerForm'
import Footer from '../components/Footer'
import { Sparkles } from 'lucide-react'

export default function Analyze() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="pt-24 pb-12 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              Powered by mBERT + ANN + Agentic AI
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-3">
              Analyze a Job Description
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl mx-auto">
              Paste English or Urdu job text. Our pipeline will classify the role,
              extract skills, detect gaps, and suggest career actions.
            </p>
          </div>

          <AnalyzerForm />
        </div>
      </div>
      <Footer />
    </div>
  )
}
