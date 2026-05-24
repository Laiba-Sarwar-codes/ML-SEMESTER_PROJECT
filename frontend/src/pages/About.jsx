import Footer from '../components/Footer'
import { BookOpen, Cpu, Brain, GitMerge, AlertTriangle, TrendingUp } from 'lucide-react'

const sections = [
  {
    icon: BookOpen,
    title: 'Problem Statement',
    color: 'text-blue-500',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    content: `Pakistani job seekers often encounter job descriptions in English, Urdu, or a mix of both languages. Traditional NLP tools either fail on Urdu or require separate pipelines. This project builds a single unified system that handles bilingual job descriptions, classifies them into broad categories, identifies relevant skills (in both languages), detects skill gaps against an ideal profile, and generates actionable career recommendations — all powered by state-of-the-art NLP and agentic AI reasoning.`,
  },
  {
    icon: Brain,
    title: 'Dataset',
    color: 'text-purple-500',
    bg: 'bg-purple-50 dark:bg-purple-900/20',
    content: 'The dataset (job_data.csv) contains 5,000 bilingual job listings with columns: job_id, description_en (English), description_ur (Urdu), category (fine-grained), skills, and experience_years. The dataset covers 9 raw categories: IT, MERN Stack Developer, Graphic Designer, Video Editor, Arabic Teacher, HR, Project Manager, Marketing, and Other. These are mapped to 5 broad categories: IT (1,480), Other (1,395), Management (1,004), Design (881), and Teaching (240). Many rows contain only English or only Urdu descriptions — the pipeline handles missing fields safely using NaN-aware preprocessing',
  },
  {
    icon: Cpu,
    title: 'Preprocessing Pipeline',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
    content: `English text is lowercased, URLs and emails removed, noisy punctuation stripped (preserving / and . for terms like ai/ml and node.js), and whitespace collapsed. Urdu text preserves Unicode ranges U+0600–U+06FF and related Arabic/Nastaliq ranges, strips URLs and emails, and collapses whitespace. Both cleaned texts are concatenated for embedding. Skill extraction uses regex pattern matching with alias normalization (e.g. "excel" → "microsoft excel", "mern" → "mern stack").`,
  },
  {
    icon: Cpu,
    title: 'mBERT Transformer',
    color: 'text-cyan-500',
    bg: 'bg-cyan-50 dark:bg-cyan-900/20',
    content: `bert-base-multilingual-cased from HuggingFace Transformers is a SOTA multilingual language model pre-trained on 104 languages using masked language modeling and next sentence prediction objectives. It tokenizes text using WordPiece and produces contextualized embeddings. We extract the 768-dimensional CLS token embedding which represents the full sequence, enabling the downstream ANN classifier to operate on rich semantic features.`,
  },
  {
    icon: Brain,
    title: 'ANN Classifier (MLPClassifier)',
    color: 'text-pink-500',
    bg: 'bg-pink-50 dark:bg-pink-900/20',
    content: `The scikit-learn MLPClassifier (Multi-Layer Perceptron) acts as our ANN. Architecture: input layer (768 dims) → hidden layer 1 (256 neurons, ReLU) → hidden layer 2 (128 neurons, ReLU) → output layer (5 categories, softmax). Optimizer: Adam. Max iterations: 300. The model produces class probabilities allowing us to report a confidence score alongside the category prediction.`,
  },
  {
    icon: Cpu,
    title: 'Ensemble Comparison',
    color: 'text-amber-500',
    bg: 'bg-amber-50 dark:bg-amber-900/20',
    content: `Three additional models are trained for comparison: (1) TF-IDF + Logistic Regression — classical baseline using n-gram TF-IDF features with 5000 max features and (1,2) n-grams. (2) TF-IDF + Random Forest — 100 tree ensemble. (3) VotingClassifier — soft voting ensemble of LR + RF. Accuracy and F1-weighted scores are stored and displayed on the Dashboard for comparison. The assignment CLO requires ensemble/comparison, so this fulfills that requirement while keeping mBERT+ANN as the primary SOTA model.`,
  },
  {
    icon: GitMerge,
    title: 'Agentic AI Layer',
    color: 'text-indigo-500',
    bg: 'bg-indigo-50 dark:bg-indigo-900/20',
    content: `The Agentic AI layer implements a 6-step reasoning pipeline: (1) Text preprocessing confirmation, (2) mBERT embedding generation, (3) ANN category prediction, (4) Bilingual skill extraction, (5) Ideal profile comparison using a knowledge base (IDEAL_PROFILE dict with must-have and nice-to-have skills per category), (6) Recommendation generation. Each step produces a reasoning trace visible to the user as a timeline. This mimics how an intelligent agent would reason step-by-step rather than producing a black-box output.`,
  },
  {
    icon: AlertTriangle,
    title: 'Limitations',
    color: 'text-red-500',
    bg: 'bg-red-50 dark:bg-red-900/20',
    content: `1. Dataset contains 5,000 samples across 9 categories — sufficient for demonstration but a production system would need tens of thousands of diverse records. 2. mBERT inference is slow on CPU (~2-5 seconds per request) — GPU deployment recommended for production. 3. Urdu skill matching is substring-based and not morphologically aware — may miss inflected or dialectal variations. 4. Ideal skill profiles are handcrafted knowledge bases — may not reflect all real-world job market variations. 5. The 15/85 train/test split is intentionally conservative to show realistic model differentiation.`,
  },
  {
    icon: TrendingUp,
    title: 'Future Improvements',
    color: 'text-teal-500',
    bg: 'bg-teal-50 dark:bg-teal-900/20',
    content: `1. Use a larger labeled dataset from Pakistani job portals (Rozee.pk, LinkedIn). 2. Fine-tune mBERT on domain-specific bilingual job descriptions. 3. Replace regex skill extraction with a NER (Named Entity Recognition) model trained on skills. 4. Implement reinforcement learning for personalized recommendation refinement. 5. Add CV/resume comparison against the job description. 6. Deploy on cloud with GPU inference endpoint.`,
  },
]

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="pt-24 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 text-sm font-medium mb-4">
              <BookOpen className="w-4 h-4" />
              Project Documentation
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-3">
              About This Project
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl mx-auto">
              ML Semester Project: Bilingual Job Description Analyzer using mBERT, ANN, and Agentic AI
            </p>
          </div>

          <div className="space-y-6">
            {sections.map(({ icon: Icon, title, color, bg, content }) => (
              <div key={title} className="card p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className={`shrink-0 w-11 h-11 rounded-xl ${bg} ${color} flex items-center justify-center`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">{title}</h2>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{content}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Tech Stack */}
          <div className="card p-6 mt-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Tech Stack</h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-semibold text-slate-700 dark:text-slate-300 mb-2">Backend</p>
                <ul className="space-y-1 text-slate-500 dark:text-slate-400">
                  {['Python · FastAPI · Uvicorn', 'Transformers (HuggingFace)', 'PyTorch (CPU inference)', 'scikit-learn (MLP, LR, RF)', 'Pandas · NumPy', 'ReportLab (PDF)'].map(t => (
                    <li key={t} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-semibold text-slate-700 dark:text-slate-300 mb-2">Frontend</p>
                <ul className="space-y-1 text-slate-500 dark:text-slate-400">
                  {['React 18 · Vite', 'Tailwind CSS', 'React Router v6', 'Recharts (visualization)', 'Axios (API calls)', 'react-hot-toast'].map(t => (
                    <li key={t} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-500 shrink-0" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
