import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { searchStories } from '../lib/hn'
import type { HNHit } from '../lib/hn'
import { StoryCard } from '../components/StoryCard'

export function SearchPage() {
  const [params, setParams] = useSearchParams()
  const [q, setQ] = useState(() => params.get('q') ?? '')
  const [hits, setHits] = useState<HNHit[]>([])
  const [page, setPage] = useState(0)
  const [nbPages, setNbPages] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => {
    if (!q) {
      setHits([])
      setPage(0)
      setNbPages(0)
      return
    }

    let mounted = true
    setLoading(true)
    setError(null)
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    searchStories({ query: q, page, hitsPerPage: 30, signal: controller.signal })
      .then((res) => {
        if (!mounted) return
        setHits((prev) => (page === 0 ? res.hits : [...prev, ...res.hits]))
        setNbPages(res.nbPages)
      })
      .catch((e: unknown) => {
        if (!mounted) return
        if ((e as any)?.name === 'AbortError') return
        setError((e as Error).message || 'Failed to load')
      })
      .finally(() => mounted && setLoading(false))

    return () => {
      mounted = false
      controller.abort()
    }
  }, [q, page])

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const form = e.target as HTMLFormElement
    const input = form.elements.namedItem('q') as HTMLInputElement
    const next = input.value.trim()
    setPage(0)
    setQ(next)
    setParams(next ? { q: next } : {})
  }

  function loadMore() {
    if (page + 1 < nbPages) setPage((p) => p + 1)
  }

  return (
    <section>
      <form onSubmit={onSubmit} className="mb-4 flex items-center gap-2">
        <input
          type="search"
          name="q"
          placeholder="Search stories..."
          className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm"
        />
        <button className="rounded-md border border-gray-300 dark:border-gray-700 px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-800">
          Search
        </button>
      </form>

      <ul className="divide-y divide-gray-100 dark:divide-gray-800">
        {hits.map((hit, idx) => (
          <li key={hit.objectID}>
            <StoryCard hit={hit} index={idx} />
          </li>
        ))}
      </ul>

      {q && (
        <div className="mt-6 flex items-center justify-center">
          {page + 1 < nbPages ? (
            <button
              onClick={loadMore}
              disabled={loading}
              className="rounded-md border border-gray-300 dark:border-gray-700 px-3 py-1.5 text-sm hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-60"
            >
              {loading ? 'Loading…' : 'Load more'}
            </button>
          ) : (
            <span className="text-sm text-gray-500">No more results</span>
          )}
        </div>
      )}

      {error && (
        <p className="mt-4 text-sm text-red-600 dark:text-red-400">{error}</p>
      )}
    </section>
  )
}
