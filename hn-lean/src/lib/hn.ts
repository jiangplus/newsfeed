export type StoryType = 'top' | 'new' | 'show' | 'ask' | 'jobs'

export interface HNHit {
  objectID: string
  title: string | null
  url: string | null
  points: number | null
  author: string | null
  num_comments: number | null
  created_at: string
  story_text?: string | null
}

export interface AlgoliaResponse<T> {
  hits: T[]
  page: number
  nbPages: number
  hitsPerPage: number
}

const API_BASE = 'https://hn.algolia.com/api/v1'

function buildTags(type: StoryType): string {
  switch (type) {
    case 'top':
      return 'front_page' // Algolia special tag for HN front page
    case 'new':
      return 'story'
    case 'show':
      return 'show_hn'
    case 'ask':
      return 'ask_hn'
    case 'jobs':
      return 'job'
  }
}

export async function fetchStories(params: {
  type: StoryType
  page?: number
  hitsPerPage?: number
  signal?: AbortSignal
}): Promise<AlgoliaResponse<HNHit>> {
  const { type, page = 0, hitsPerPage = 30, signal } = params
  const endpoint = type === 'new' ? 'search_by_date' : 'search'
  const tags = buildTags(type)
  const url = new URL(`${API_BASE}/${endpoint}`)
  url.searchParams.set('tags', tags)
  url.searchParams.set('page', String(page))
  url.searchParams.set('hitsPerPage', String(hitsPerPage))

  const response = await fetchWithTimeout(url.toString(), { signal })
  if (!response.ok) throw new Error(`HN request failed: ${response.status}`)
  return (await response.json()) as AlgoliaResponse<HNHit>
}

export async function searchStories(params: {
  query: string
  page?: number
  hitsPerPage?: number
  signal?: AbortSignal
}): Promise<AlgoliaResponse<HNHit>> {
  const { query, page = 0, hitsPerPage = 30, signal } = params
  const url = new URL(`${API_BASE}/search`)
  url.searchParams.set('query', query)
  url.searchParams.set('tags', 'story')
  url.searchParams.set('page', String(page))
  url.searchParams.set('hitsPerPage', String(hitsPerPage))

  const response = await fetchWithTimeout(url.toString(), { signal })
  if (!response.ok) throw new Error(`HN search failed: ${response.status}`)
  return (await response.json()) as AlgoliaResponse<HNHit>
}

export function getItemLink(hit: HNHit): string {
  if (hit.url) return hit.url
  return `https://news.ycombinator.com/item?id=${hit.objectID}`
}

export function getDomain(url: string | null): string | null {
  if (!url) return null
  try {
    const { hostname } = new URL(url)
    return hostname.replace(/^www\./, '')
  } catch {
    return null
  }
}

export function timeAgo(iso: string): string {
  const now = Date.now()
  const then = new Date(iso).getTime()
  const diffSec = Math.max(1, Math.floor((now - then) / 1000))
  const mins = Math.floor(diffSec / 60)
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  if (days < 30) return `${days}d ago`
  const months = Math.floor(days / 30)
  if (months < 12) return `${months}mo ago`
  const years = Math.floor(months / 12)
  return `${years}y ago`
}

async function fetchWithTimeout(
  input: RequestInfo | URL,
  init: RequestInit & { timeoutMs?: number } = {},
) {
  const { timeoutMs = 10000, signal, ...rest } = init
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs)
  const compositeSignal = mergeSignals(signal ?? undefined, controller.signal)
  try {
    return await fetch(input, { ...rest, signal: compositeSignal })
  } finally {
    clearTimeout(timeoutId)
  }
}

function mergeSignals(a?: AbortSignal, b?: AbortSignal): AbortSignal | undefined {
  if (!a) return b
  if (!b) return a
  const controller = new AbortController()
  const onAbortA = () => controller.abort(a.reason)
  const onAbortB = () => controller.abort(b.reason)
  a.addEventListener('abort', onAbortA)
  b.addEventListener('abort', onAbortB)
  if (a.aborted) controller.abort(a.reason)
  if (b.aborted) controller.abort(b.reason)
  return controller.signal
}
