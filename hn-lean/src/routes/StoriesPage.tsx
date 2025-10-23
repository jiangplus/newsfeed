import { useEffect, useRef, useState } from 'react'
import { fetchStories } from '../lib/hn'
import type { HNHit, StoryType } from '../lib/hn'
import { StoryCard } from '../components/StoryCard'

export function StoriesPage({ type }: { type: StoryType }) {
  const [hits, setHits] = useState<HNHit[]>([])
  const [page, setPage] = useState(0)
  const [nbPages, setNbPages] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => {
    // Reset when type changes
    setHits([])
    setPage(0)
    setNbPages(1)
  }, [type])

  useEffect(() => {
    let mounted = true
    setLoading(true)
    setError(null)
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    fetchStories({ type, page, hitsPerPage: 30, signal: controller.signal })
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
  }, [type, page])

  function loadMore() {
    if (page + 1 < nbPages) setPage((p) => p + 1)
  }

  return (
    <section>
      <div className="flex items-center justify-between mb-4 gap-2">
        <h2 className="text-xl font-semibold capitalize">{type} stories</h2>
        <a
          href={
            type === 'jobs'
              ? 'https://news.ycombinator.com/jobs'
              : 'https://news.ycombinator.com/' + type
          }
          target="_blank"
          rel="noreferrer"
          className="text-sm text-gray-500 hover:underline"
        >
          on HN ↗
        </a>
      </div>

      <ul className="divide-y divide-gray-100 dark:divide-gray-800">
        {hits.map((hit, idx) => (
          <li key={hit.objectID}>
            <StoryCard hit={hit} index={idx} />
          </li>
        ))}
      </ul>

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
          <span className="text-sm text-gray-500">No more stories</span>
        )}
      </div>

      {error && (
        <p className="mt-4 text-sm text-red-600 dark:text-red-400">{error}</p>
      )}
    </section>
  )
}
