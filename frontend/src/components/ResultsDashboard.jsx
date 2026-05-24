import { useState } from 'react'
import { Download, CheckCircle, AlertTriangle, Info, ChevronDown, ChevronUp } from 'lucide-react'
import toast from 'react-hot-toast'
import SkillChips from './SkillChips'
import RecommendationCard from './RecommendationCard'
import { downloadReport } from '../services/api'

const CATEGORY_COLORS = {
  IT: 'from-blue-600 to-cyan-500',
  Design: 'from-purple-600 to-pink-500',
  Teaching: 'from-emerald-600 to-teal-500',
  Management: 'from-orange-600 to-amber-500',
  Other: 'from-slate-600 to-slate-400',
}

export default function ResultsDashboard({ result, descriptionEn, descriptionUr }) {
  const [downloading, setDownloading] = useState(false)
  const [stepsOpen, setStepsOpen] = useState(false)

  const catColor = CATEGORY_COLORS[result.predicted_category] || 'from-brand-600 to-accent-500'
  const confidencePct = (result.confidence * 100).toFixed(1)

  const handleDownload = async () => {
    setDownloading(true)
    try {
      await downloadReport(result, descriptionEn, descriptionUr)
      toast.success('Report downloaded!')
    } catch (e) {
      toast.error('Failed to download report. Is the backend running?')
    } finally {
      setDownloading(false)
    }
  }

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Category Badge */}
        <div className={`flex-1 card p-6 bg-gradient-to-br ${catColor} text-white border-0`}>
          <p className="text-white/70 text-sm font-medium mb-1">Predicted Category</p>
          <h2 className="text-3xl font-extrabold mb-3">{result.predicted_category}</h2>
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-white/20 rounded-full h-2">
              <div
                className="bg-white rounded-full h-2 transition-all duration-1000"
                style={{ width: `${confidencePct}%` }}
              />
            </div>
            <span className="text-white font-bold text-lg">{confidencePct}%</span>
          </div>
          <p className="text-white/60 text-xs mt-1">Confidence Score</p>
        </div>

        {/* Quick Stats */}
        <div className="card p-6 flex-1 grid grid-cols-3 gap-4 text-center">
          <Stat
            label="Total Skills"
            value={result.skills_detected.length}
            color="text-brand-600 dark:text-brand-400"
          />
          <Stat
            label="Critical Gaps"
            value={result.missing_must_have.length}
            color="text-red-600 dark:text-red-400"
          />
          <Stat
            label="Recommendations"
            value={result.recommendations.length}
            color="text-amber-600 dark:text-amber-400"
          />
        </div>
      </div>

      {/* Skills Detected */}
      <div className="card p-6">
        <h3 className="section-title text-xl mb-4 flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-emerald-500" />
          Detected Skills
        </h3>
        <div className="space-y-3">
          {result.english_skills.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                English Skills
              </p>
              <SkillChips skills={result.english_skills} variant="default" />
            </div>
          )}
          {result.urdu_skills.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                Urdu Skills · اردو مہارتیں
              </p>
              <SkillChips skills={result.urdu_skills} variant="purple" urdu />
            </div>
          )}
          {result.english_skills.length === 0 && result.urdu_skills.length === 0 && (
            <p className="text-slate-400 text-sm italic">No skills detected in the input.</p>
          )}
        </div>
      </div>

      {/* Skill Gaps */}
      <div className="card p-6">
        <h3 className="section-title text-xl mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-amber-500" />
          Skill Gap Analysis
        </h3>
        <div className="space-y-5">
          <div>
            <p className="text-xs font-semibold text-red-500 uppercase tracking-wider mb-2 flex items-center gap-1">
              🚨 Missing Must-Have Skills
            </p>
            {result.missing_must_have.length > 0 ? (
              <SkillChips skills={result.missing_must_have} variant="danger" />
            ) : (
              <p className="text-emerald-600 dark:text-emerald-400 text-sm font-medium">
                ✅ All must-have skills are present!
              </p>
            )}
          </div>
          <div>
            <p className="text-xs font-semibold text-amber-500 uppercase tracking-wider mb-2 flex items-center gap-1">
              💡 Missing Nice-to-Have Skills
            </p>
            {result.missing_nice_to_have.length > 0 ? (
              <SkillChips skills={result.missing_nice_to_have} variant="warning" />
            ) : (
              <p className="text-emerald-600 dark:text-emerald-400 text-sm font-medium">
                ⭐ All nice-to-have skills are present!
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="card p-6">
        <h3 className="section-title text-xl mb-4">Career Recommendations</h3>
        <div className="space-y-3">
          {result.recommendations.map((rec, i) => (
            <RecommendationCard key={i} recommendation={rec} index={i} />
          ))}
        </div>
      </div>

      {/* Reasoning Steps */}
      <div className="card p-6">
        <button
          className="w-full flex items-center justify-between"
          onClick={() => setStepsOpen((o) => !o)}
        >
          <h3 className="section-title text-xl mb-0 flex items-center gap-2">
            <Info className="w-5 h-5 text-brand-500" />
            Agentic AI Reasoning Steps
          </h3>
          {stepsOpen ? (
            <ChevronUp className="w-5 h-5 text-slate-400" />
          ) : (
            <ChevronDown className="w-5 h-5 text-slate-400" />
          )}
        </button>

        {stepsOpen && (
          <div className="mt-4 relative">
            {/* Timeline line */}
            <div className="absolute left-[22px] top-4 bottom-4 w-0.5 bg-brand-200 dark:bg-brand-900" />

            <div className="space-y-4">
              {result.agent_reasoning_steps.map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className="shrink-0 w-11 h-11 rounded-full bg-brand-600 text-white flex items-center justify-center font-bold text-sm shadow-md z-10">
                    {step.step}
                  </div>
                  <div className="flex-1 pb-2">
                    <p className="font-semibold text-slate-900 dark:text-white text-sm">{step.title}</p>
                    <p className="text-slate-500 dark:text-slate-400 text-xs mt-1 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Download */}
      <button
        onClick={handleDownload}
        disabled={downloading}
        className="w-full btn-primary flex items-center justify-center gap-2 py-4 text-base"
      >
        <Download className="w-5 h-5" />
        {downloading ? 'Generating PDF...' : 'Download Analysis Report (PDF)'}
      </button>
    </div>
  )
}

function Stat({ label, value, color }) {
  return (
    <div>
      <div className={`text-3xl font-extrabold ${color}`}>{value}</div>
      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-medium">{label}</div>
    </div>
  )
}
