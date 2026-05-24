import { useState, useEffect } from 'react'
import { Sparkles, RotateCcw, ChevronRight, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { analyzeJob, fetchSampleJobs } from '../services/api'
import ResultsDashboard from './ResultsDashboard'

const SAMPLE_LABELS = {
  IT: '💻 IT Sample',
  Design: '🎨 Design Sample',
  Teaching: '📚 Teaching Sample',
  Management: '🗂️ Management Sample',
  Other: '📋 Other Sample',
}

export default function AnalyzerForm() {
  const [descEn, setDescEn] = useState('')
  const [descUr, setDescUr] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [samples, setSamples] = useState([])
  const [samplesLoading, setSamplesLoading] = useState(false)

  useEffect(() => {
    setSamplesLoading(true)
    fetchSampleJobs()
      .then(setSamples)
      .catch(() => toast.error('Could not load sample jobs'))
      .finally(() => setSamplesLoading(false))
  }, [])

  const handleAnalyze = async () => {
    if (!descEn.trim() && !descUr.trim()) {
      toast.error('Please enter at least one job description.')
      return
    }
    setLoading(true)
    setResult(null)
    try {
      const data = await analyzeJob(descEn, descUr)
      setResult(data)
      toast.success('Analysis complete!')
      setTimeout(() => {
        document.getElementById('results-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 200)
    } catch (err) {
      const msg = err?.response?.data?.detail || 'Analysis failed. Is the backend running?'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setDescEn('')
    setDescUr('')
    setResult(null)
  }

  const loadSample = (sample) => {
    setDescEn(sample.description_en)
    setDescUr(sample.description_ur)
    setResult(null)
    toast.success(`Loaded ${sample.broad_category} sample`)
  }

  return (
    <div className="space-y-8">
      {/* Form Card */}
      <div className="card p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-600 to-accent-500 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Job Description Input</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Paste one or both languages — the analyzer handles both
            </p>
          </div>
        </div>

        {/* Sample Buttons */}
        <div className="mb-6">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
            Quick Samples
          </p>
          <div className="flex flex-wrap gap-2">
            {samplesLoading
              ? Array(5)
                  .fill(0)
                  .map((_, i) => (
                    <div key={i} className="h-8 w-28 rounded-lg bg-slate-200 dark:bg-slate-800 animate-pulse" />
                  ))
              : samples.map((s) => (
                  <button
                    key={s.job_id}
                    onClick={() => loadSample(s)}
                    className="btn-secondary text-sm py-1.5 px-3"
                  >
                    {SAMPLE_LABELS[s.broad_category] || s.broad_category}
                  </button>
                ))}
          </div>
        </div>

        {/* Text Areas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              English Job Description
            </label>
            <textarea
              className="input-area h-52"
              placeholder="Paste the English job description here... e.g. 'We are looking for a Python Developer with SQL and machine learning experience...'"
              value={descEn}
              onChange={(e) => setDescEn(e.target.value)}
            />
            <p className="text-xs text-slate-400 mt-1.5">{descEn.length} characters</p>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Urdu Job Description · اردو تفصیل
            </label>
            <textarea
              className="input-area h-52 urdu-text text-base"
              placeholder="یہاں اردو میں نوکری کی تفصیل چسپاں کریں..."
              value={descUr}
              onChange={(e) => setDescUr(e.target.value)}
              dir="rtl"
            />
            <p className="text-xs text-slate-400 mt-1.5 text-right">{descUr.length} حروف</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="btn-primary flex-1 flex items-center justify-center gap-2 py-3.5 text-base"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing... (mBERT loading may take a moment)
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Analyze Job Description
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
          <button
            onClick={handleClear}
            disabled={loading}
            className="btn-secondary flex items-center justify-center gap-2 px-6"
          >
            <RotateCcw className="w-4 h-4" />
            Clear
          </button>
        </div>

        {loading && (
          <div className="mt-4 p-4 rounded-xl bg-brand-50 dark:bg-brand-900/20 border border-brand-200 dark:border-brand-800">
            <p className="text-sm text-brand-700 dark:text-brand-300 flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              Processing with mBERT + ANN pipeline. If this is the first request, the model is loading (~30s)...
            </p>
          </div>
        )}
      </div>

      {/* Results */}
      {result && (
        <div id="results-panel">
          <ResultsDashboard
            result={result}
            descriptionEn={descEn}
            descriptionUr={descUr}
          />
        </div>
      )}
    </div>
  )
}
