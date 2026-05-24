import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Globe, Shield } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-brand-900/80 to-slate-900" />
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-600/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-500/15 rounded-full blur-3xl animate-pulse-slow animation-delay-300" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-700/10 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-20 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-600/20 border border-brand-500/30 text-brand-300 text-sm font-medium mb-8 backdrop-blur-sm">
          <Zap className="w-4 h-4 text-brand-400" />
          ML Semester Project · Bilingual NLP
        </div>

        {/* Title */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6 tracking-tight">
          Bilingual Job{' '}
          <span className="bg-gradient-to-r from-brand-400 via-accent-400 to-brand-300 bg-clip-text text-transparent">
            Description
          </span>
          <br />
          Analyzer
        </h1>

        {/* Urdu tagline */}
        <p className="urdu-text text-xl text-slate-300 mb-4 leading-loose">
          اردو اور انگریزی نوکری کی تفصیل کا تجزیہ کریں — مشین لرننگ کے ذریعے
        </p>

        <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
          Paste English or Urdu job descriptions and get AI-powered skill analysis,
          gap detection, and personalized career recommendations using{' '}
          <span className="text-brand-300 font-semibold">mBERT + ANN + Agentic AI</span>.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link
            to="/analyze"
            className="inline-flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-500 text-white font-bold px-8 py-4 rounded-2xl text-base transition-all duration-200 shadow-xl hover:shadow-brand-500/30 hover:-translate-y-1"
          >
            Analyze Job Description
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            to="/dashboard"
            className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold px-8 py-4 rounded-2xl text-base transition-all duration-200 backdrop-blur-sm"
          >
            View Model Metrics
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto">
          {[
            { icon: Globe, label: 'Bilingual', sub: 'English + Urdu' },
            { icon: Zap, label: 'mBERT', sub: '768-dim Embedding' },
            { icon: Shield, label: 'Agentic AI', sub: 'Reasoning Steps' },
          ].map(({ icon: Icon, label, sub }) => (
            <div
              key={label}
              className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
            >
              <Icon className="w-6 h-6 text-brand-400 mx-auto mb-2" />
              <div className="text-white font-bold text-base">{label}</div>
              <div className="text-slate-400 text-xs mt-0.5">{sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-slate-50 dark:from-slate-950 to-transparent" />
    </section>
  )
}
