import MetricsDashboard from '../components/MetricsDashboard'
import Footer from '../components/Footer'
import { BarChart2 } from 'lucide-react'

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="pt-24 pb-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 text-sm font-medium mb-4">
              <BarChart2 className="w-4 h-4" />
              Model Performance Analytics
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-3">
              ML Dashboard
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl mx-auto">
              Accuracy, F1 scores, confusion matrix, and model comparisons for
              mBERT+ANN, TF-IDF+LR, TF-IDF+RF, and the Ensemble model.
            </p>
          </div>

          <MetricsDashboard />
        </div>
      </div>
      <Footer />
    </div>
  )
}
