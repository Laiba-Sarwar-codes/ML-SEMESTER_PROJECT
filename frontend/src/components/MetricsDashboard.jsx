import { useEffect, useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis,
} from 'recharts'
import { fetchMetrics } from '../services/api'
import { Loader2, TrendingUp, Database, Target, BarChart2 } from 'lucide-react'
import toast from 'react-hot-toast'

const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444']

export default function MetricsDashboard() {
  const [metrics, setMetrics] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMetrics()
      .then(setMetrics)
      .catch(() => toast.error('Could not load metrics. Is the backend running?'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-brand-500" />
        <p className="text-slate-500 dark:text-slate-400">Loading model metrics...</p>
      </div>
    )
  }

  if (!metrics) {
    return (
      <div className="card p-8 text-center">
        <p className="text-slate-500">No metrics available. Make sure the backend is running and models are trained.</p>
      </div>
    )
  }

  const modelComparison = [
    { name: 'mBERT + ANN', accuracy: +(metrics.mbert_ann_accuracy * 100).toFixed(1), f1: +(metrics.mbert_ann_f1 * 100).toFixed(1) },
    { name: 'TF-IDF + LR', accuracy: +(metrics.tfidf_lr_accuracy * 100).toFixed(1), f1: +(metrics.tfidf_lr_f1 * 100).toFixed(1) },
    { name: 'TF-IDF + RF', accuracy: +(metrics.tfidf_rf_accuracy * 100).toFixed(1), f1: +(metrics.tfidf_rf_f1 * 100).toFixed(1) },
    { name: 'Ensemble', accuracy: +(metrics.ensemble_accuracy * 100).toFixed(1), f1: +(metrics.ensemble_f1 * 100).toFixed(1) },
  ]

  const catDist = Object.entries(metrics.category_distribution).map(([name, value], i) => ({
    name, value, fill: COLORS[i % COLORS.length],
  }))

  const catLabels = metrics.category_labels || []
  const cm = metrics.confusion_matrix || []

  // Classification report per-class
  const perClass = catLabels.map((cat) => {
    const row = metrics.classification_report[cat] || {}
    return {
      category: cat,
      precision: +((row.precision || 0) * 100).toFixed(1),
      recall: +((row.recall || 0) * 100).toFixed(1),
      f1: +((row['f1-score'] || 0) * 100).toFixed(1),
    }
  }).filter(r => r.precision > 0 || r.recall > 0 || r.f1 > 0)

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <SummaryCard
          icon={<Database className="w-5 h-5" />}
          label="Total Samples"
          value={metrics.total_samples}
          color="blue"
        />
        <SummaryCard
          icon={<TrendingUp className="w-5 h-5" />}
          label="mBERT+ANN Accuracy"
          value={`${(metrics.mbert_ann_accuracy * 100).toFixed(1)}%`}
          color="emerald"
        />
        <SummaryCard
          icon={<Target className="w-5 h-5" />}
          label="mBERT+ANN F1 Score"
          value={`${(metrics.mbert_ann_f1 * 100).toFixed(1)}%`}
          color="purple"
        />
        <SummaryCard
          icon={<BarChart2 className="w-5 h-5" />}
          label="Categories"
          value={catLabels.length}
          color="amber"
        />
      </div>

      {/* Model Comparison Chart */}
      <div className="card p-6">
        <h3 className="section-title mb-6">Model Comparison — Accuracy & F1 Score</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={modelComparison} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <XAxis dataKey="name" tick={{ fontSize: 12, fontFamily: 'Sora' }} />
            <YAxis domain={[0, 100]} tickFormatter={(v) => `${v}%`} tick={{ fontSize: 12 }} />
            <Tooltip formatter={(v) => `${v}%`} contentStyle={{ borderRadius: '12px', fontFamily: 'Sora' }} />
            <Legend />
            <Bar dataKey="accuracy" name="Accuracy %" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            <Bar dataKey="f1" name="F1 Score %" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <p className="text-xs text-slate-400 text-center mt-2">
          ⭐ mBERT + ANN is the primary model (transformer-based, 768-dim embeddings)
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Distribution */}
        <div className="card p-6">
          <h3 className="section-title mb-6">Dataset Category Distribution</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={catDist}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                labelLine={true}
              >
                {catDist.map((entry, index) => (
                  <Cell key={index} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: '12px', fontFamily: 'Sora' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Per-Class Metrics Radar */}
        {perClass.length > 0 && (
          <div className="card p-6">
            <h3 className="section-title mb-6">Per-Category F1 Scores</h3>
            <ResponsiveContainer width="100%" height={260}>
              <RadarChart data={perClass} cx="50%" cy="50%" outerRadius={90}>
                <PolarGrid />
                <PolarAngleAxis dataKey="category" tick={{ fontSize: 11 }} />
                <Radar name="F1 Score" dataKey="f1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                <Tooltip formatter={(v) => `${v}%`} contentStyle={{ borderRadius: '12px', fontFamily: 'Sora' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Per-Class Classification Report */}
      {perClass.length > 0 && (
        <div className="card p-6 overflow-x-auto">
          <h3 className="section-title mb-4">Classification Report (mBERT + ANN)</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className="text-left py-2 pr-4 text-slate-500 dark:text-slate-400 font-semibold">Category</th>
                <th className="text-center py-2 px-3 text-slate-500 dark:text-slate-400 font-semibold">Precision</th>
                <th className="text-center py-2 px-3 text-slate-500 dark:text-slate-400 font-semibold">Recall</th>
                <th className="text-center py-2 px-3 text-slate-500 dark:text-slate-400 font-semibold">F1-Score</th>
              </tr>
            </thead>
            <tbody>
              {perClass.map((row, i) => (
                <tr key={i} className="border-b border-slate-100 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30">
                  <td className="py-2.5 pr-4 font-medium text-slate-900 dark:text-white">{row.category}</td>
                  <td className="py-2.5 px-3 text-center">
                    <ScoreBadge value={row.precision} />
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    <ScoreBadge value={row.recall} />
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    <ScoreBadge value={row.f1} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Confusion Matrix */}
      {cm.length > 0 && catLabels.length > 0 && (
        <div className="card p-6 overflow-x-auto">
          <h3 className="section-title mb-4">Confusion Matrix</h3>
          <div className="min-w-fit">
            <table className="text-xs border-collapse">
              <thead>
                <tr>
                  <th className="p-2 text-slate-400">Actual ↓ / Pred →</th>
                  {catLabels.map((l) => (
                    <th key={l} className="p-2 text-brand-600 dark:text-brand-400 font-semibold whitespace-nowrap">
                      {l}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cm.map((row, i) => (
                  <tr key={i}>
                    <td className="p-2 font-semibold text-brand-600 dark:text-brand-400 whitespace-nowrap">
                      {catLabels[i]}
                    </td>
                    {row.map((val, j) => (
                      <td
                        key={j}
                        className={`p-2 text-center rounded font-mono ${
                          i === j
                            ? 'bg-brand-100 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 font-bold'
                            : val > 0
                            ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400'
                            : 'text-slate-300 dark:text-slate-700'
                        }`}
                      >
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

function SummaryCard({ icon, label, value, color }) {
  const colors = {
    blue: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20',
    emerald: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20',
    purple: 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20',
    amber: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20',
  }
  return (
    <div className="card p-5">
      <div className={`w-10 h-10 rounded-xl ${colors[color]} flex items-center justify-center mb-3`}>
        {icon}
      </div>
      <div className="text-2xl font-extrabold text-slate-900 dark:text-white">{value}</div>
      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{label}</div>
    </div>
  )
}

function ScoreBadge({ value }) {
  const color =
    value >= 80
      ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
      : value >= 60
      ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
      : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'

  return (
    <span className={`inline-block px-2 py-0.5 rounded-md text-xs font-bold ${color}`}>
      {value}%
    </span>
  )
}
