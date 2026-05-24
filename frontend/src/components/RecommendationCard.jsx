import { Lightbulb, AlertTriangle, Star } from 'lucide-react'

export default function RecommendationCard({ recommendation, index }) {
  const isCritical = recommendation.startsWith('🚨')
  const isNice = recommendation.startsWith('💡')

  const style = isCritical
    ? 'border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20'
    : isNice
    ? 'border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20'
    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40'

  const Icon = isCritical ? AlertTriangle : isNice ? Lightbulb : Star
  const iconColor = isCritical
    ? 'text-red-500'
    : isNice
    ? 'text-amber-500'
    : 'text-brand-500'

  const cleanText = recommendation.replace(/^[🚨💡]\s*/, '')

  return (
    <div
      className={`flex items-start gap-3 p-4 rounded-xl border transition-all hover:shadow-sm ${style}`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className={`mt-0.5 shrink-0 ${iconColor}`}>
        <Icon className="w-4 h-4" />
      </div>
      <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{cleanText}</p>
    </div>
  )
}
