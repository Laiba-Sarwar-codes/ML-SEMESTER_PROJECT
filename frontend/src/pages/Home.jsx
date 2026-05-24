import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import CategoryGuide from '../components/CategoryGuide'
import Footer from '../components/Footer'
import {
  Globe, Cpu, Brain, GitMerge, FileText, BarChart2,
  ArrowRight, CheckCircle,
} from 'lucide-react'

const FEATURES = [
  {
    icon: Globe,
    title: 'Bilingual Support',
    desc: 'Analyze job descriptions written in English, Urdu, or mixed language seamlessly.',
    color: 'text-blue-500 bg-blue-100 dark:bg-blue-900/30',
  },
  {
    icon: Cpu,
    title: 'mBERT Embeddings',
    desc: 'bert-base-multilingual-cased generates 768-dim CLS embeddings for deep semantic understanding.',
    color: 'text-purple-500 bg-purple-100 dark:bg-purple-900/30',
  },
  {
    icon: Brain,
    title: 'ANN Classification',
    desc: 'MLPClassifier with hidden layers (256, 128) trained on bilingual job data predicts category with confidence.',
    color: 'text-pink-500 bg-pink-100 dark:bg-pink-900/30',
  },
  {
    icon: GitMerge,
    title: 'Agentic AI Reasoning',
    desc: '6-step reasoning pipeline: preprocess → embed → classify → extract → compare → recommend.',
    color: 'text-emerald-500 bg-emerald-100 dark:bg-emerald-900/30',
  },
  {
    icon: FileText,
    title: 'PDF Report',
    desc: 'Download a complete analysis report including skills, gaps, recommendations, and reasoning steps.',
    color: 'text-amber-500 bg-amber-100 dark:bg-amber-900/30',
  },
  {
    icon: BarChart2,
    title: 'Ensemble Comparison',
    desc: 'Compare mBERT+ANN vs TF-IDF+LR vs TF-IDF+RF vs VotingEnsemble with accuracy and F1 charts.',
    color: 'text-cyan-500 bg-cyan-100 dark:bg-cyan-900/30',
  },
]

const HOW_IT_WORKS = [
  'Paste an English or Urdu job description',
  'mBERT tokenizes and embeds the combined text',
  'ANN classifies into IT, Design, Teaching, Management, or Other',
  'Skill extractor identifies English and Urdu skills',
  'Agentic AI compares with ideal profile',
  'Recommendations and PDF report are generated',
]

export default function Home() {
  return (
    <div>
      <Hero />

      {/* Features */}
      <section className="py-24 px-4 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-3">
              Everything You Need
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl mx-auto">
              A complete ML pipeline from raw bilingual text to actionable career insights.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="card p-6 hover:shadow-md transition-all hover:-translate-y-0.5 group">
                <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base mb-2">{title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-4 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-3">
              How It Works
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              Six agentic reasoning steps from raw text to career insight.
            </p>
          </div>

          <div className="space-y-4">
            {HOW_IT_WORKS.map((step, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-5 card hover:shadow-sm transition-shadow"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-brand-600 to-accent-500 text-white flex items-center justify-center font-bold text-sm shadow-md">
                  {i + 1}
                </div>
                <div className="flex items-center gap-2 flex-1">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                  <p className="text-slate-700 dark:text-slate-300 font-medium">{step}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/analyze" className="btn-primary inline-flex items-center gap-2 text-base py-4 px-8">
              Try It Now <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Category Guide */}
      <div className="bg-slate-50 dark:bg-slate-950">
        <CategoryGuide />
      </div>

      <Footer />
    </div>
  )
}
