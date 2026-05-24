export default function SkillChips({ skills = [], variant = 'default', urdu = false }) {
  const variants = {
    default: 'bg-brand-100 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800',
    danger: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800',
    warning: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800',
    success: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800',
    purple: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 border border-purple-200 dark:border-purple-800',
  }

  if (!skills || skills.length === 0) {
    return (
      <p className="text-slate-400 dark:text-slate-600 text-sm italic">None detected</p>
    )
  }

  return (
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span
          key={skill}
          className={`skill-chip ${variants[variant]} ${urdu ? 'urdu-text text-base' : 'text-sm'}`}
        >
          {skill}
        </span>
      ))}
    </div>
  )
}
