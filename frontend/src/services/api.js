import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 120000, // 2min — mBERT can take time on first load
  headers: { 'Content-Type': 'application/json' },
})

export const analyzeJob = async (descriptionEn, descriptionUr) => {
  const { data } = await api.post('/api/analyze-job', {
    description_en: descriptionEn,
    description_ur: descriptionUr,
  })
  return data
}

export const fetchSampleJobs = async () => {
  const { data } = await api.get('/api/sample-jobs')
  return data
}

export const fetchMetrics = async () => {
  const { data } = await api.get('/api/metrics')
  return data
}

export const fetchCategories = async () => {
  const { data } = await api.get('/api/categories')
  return data
}

export const downloadReport = async (analysis, descriptionEn, descriptionUr) => {
  const response = await api.post(
    '/api/download-report',
    { analysis, description_en: descriptionEn, description_ur: descriptionUr },
    { responseType: 'blob' },
  )
  const url = window.URL.createObjectURL(new Blob([response.data], { type: 'application/pdf' }))
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', 'job_analysis_report.pdf')
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.URL.revokeObjectURL(url)
}

export const checkHealth = async () => {
  const { data } = await api.get('/')
  return data
}
