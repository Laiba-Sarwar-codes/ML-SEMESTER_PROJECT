import { useEffect, useState } from 'react'
import { fetchCategories } from '../services/api'
import { CheckCircle, Star } from 'lucide-react'

const CAT_ICONS = {
  IT: '💻',
  Design: '🎨',
  Teaching: '📚',
  Management: '🗂️',
  Other: '📋',
}

const CAT_COLORS = {
  IT: 'border-blue-200 dark:border-blue-900 bg-blue-50/50 dark:bg-blue-900/10',
  Design: 'border-purple-200 dark:border-purple-900 bg-purple-50/50 dark:bg-purple-900/10',
  Teaching: 'border-emerald-200 dark:border-emerald-900 bg-emerald-50/50 dark:bg-emerald-900/10',
  Management: 'border-amber-200 dark:border-amber-900 bg-amber-50/50 dark:bg-amber-900/10',
  Other: 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/10',
}

export default function CategoryGuide() {
  const [categories, setCategories] = useState([])

  useEffect(() => {
    fetchCategories().then(setCategories).catch(console.error)
  }, [])

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-3">
            Ideal Skill Profiles
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl mx-auto">
            Our Agentic AI compares your job description against these ideal profiles
            to identify skill gaps and generate recommendations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className={`card p-6 border-2 ${CAT_COLORS[cat.name] || CAT_COLORS.Other} hover:shadow-md transition-shadow`}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{CAT_ICONS[cat.name] || '📋'}</span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{cat.name}</h3>
              </div>

              {cat.must_have.length > 0 && (
                <div className="mb-3">
                  <p className="flex items-center gap-1 text-xs font-semibold text-red-600 dark:text-red-400 uppercase tracking-wider mb-2">
                    <CheckCircle className="w-3 h-3" />
                    Must-Have
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.must_have.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {cat.nice_to_have.length > 0 && (
                <div>
                  <p className="flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-2">
                    <Star className="w-3 h-3" />
                    Nice-to-Have
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.nice_to_have.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {cat.must_have.length === 0 && cat.nice_to_have.length === 0 && (
                <p className="text-sm text-slate-400 italic">No predefined profile for this category.</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
