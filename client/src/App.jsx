import { useState, useEffect, useRef } from 'react'
import * as api from './api/client'
import Header from './components/Header'
import DocumentForm from './components/DocumentForm'
import DocumentList from './components/DocumentList'
import SearchBar from './components/SearchBar'
import SearchResults from './components/SearchResults'
import Toast from './components/Toast'

export default function App() {
  const [docs, setDocs] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(null)
  const [searching, setSearching] = useState(false)
  const [response, setResponse] = useState(null)
  const [toast, setToast] = useState(null)
  const request = useRef(0)
  function report(error) {
    setToast({ error: true, message: error.message })
  }
  useEffect(() => {
    api
      .listDocuments()
      .then(setDocs)
      .catch(report)
      .finally(() => setLoading(false))
  }, [])
  function clearResults() {
    // Ignore pending responses after the library or query changes.
    request.current++
    setResponse(null)
    setSearching(false)
  }
  async function add(doc) {
    setSaving(true)
    try {
      const saved = await api.addDocument(doc)
      setDocs((previous) => [saved, ...previous])
      clearResults()
      setToast({ message: 'Document added' })
      return true
    } catch (error) {
      report(error)
      return false
    } finally {
      setSaving(false)
    }
  }
  async function remove(id) {
    setDeleting(id)
    try {
      await api.deleteDocument(id)
      setDocs((previous) => previous.filter((doc) => doc._id !== id))
      clearResults()
      setToast({ message: 'Document deleted' })
    } catch (error) {
      report(error)
    } finally {
      setDeleting(null)
    }
  }
  async function search(query, useAI) {
    const id = ++request.current
    setSearching(true)
    setResponse(null)
    try {
      const data = await api.searchDocuments(query, useAI)
      if (id === request.current) setResponse(data)
    } catch (error) {
      if (id === request.current) report(error)
    } finally {
      if (id === request.current) setSearching(false)
    }
  }
  return (
    <>
      <Header />
      <main className="mx-auto grid max-w-6xl items-start gap-6 px-4 py-6 sm:px-7 sm:py-9 lg:grid-cols-[38%_1fr]">
        <div className="grid min-w-0 gap-6">
          <DocumentForm onAdd={add} saving={saving} loading={loading} />
          <DocumentList
            docs={docs}
            loading={loading}
            deleting={deleting}
            onRemove={remove}
          />
        </div>
        <div className="grid min-w-0 gap-6 max-lg:row-start-1">
          <SearchBar
            onSearch={search}
            searching={searching}
            reset={clearResults}
          />
          <SearchResults response={response} searching={searching} />
        </div>
      </main>
      {toast && <Toast toast={toast} setToast={setToast} />}
    </>
  )
}
