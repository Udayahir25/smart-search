import axios from 'axios'
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 30000,
})
api.interceptors.response.use(
  (response) => response.data.data,
  (error) => {
    throw new Error(
      error.response?.data?.message ||
        'Could not reach the API. Check the server and try again.',
    )
  },
)
export const listDocuments = () => api.get('/documents')
export const addDocument = (doc) => api.post('/documents', doc)
export const deleteDocument = (id) => api.delete('/documents/' + id)
export const searchDocuments = (query, useAI) =>
  api.post('/search', { query, useAI })
