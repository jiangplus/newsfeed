import type { HNHit } from '../lib/hn'
import { getDomain, getItemLink, timeAgo } from '../lib/hn'

export function StoryCard({ hit, index }: { hit: HNHit; index?: number }) {
  const link = getItemLink(hit)
  const domain = getDomain(hit.url)

  return (
    <article className="group rounded-lg border border-transparent hover:border-gray-200 dark:hover:border-gray-800 px-3 py-2 transition-colors">
      <div className="flex items-start gap-3">
        {typeof index === 'number' && (
          <span className="w-6 shrink-0 text-right tabular-nums text-sm text-gray-400 dark:text-gray-500 mt-1">
            {index + 1}.
          </span>
        )}
        <div className="min-w-0">
          <h3 className="text-base font-medium leading-snug">
            <a
              href={link}
              target="_blank"
              className="line-clamp-2 decoration-dotted hover:underline"
              rel="noreferrer"
            >
              {hit.title || '(no title)'}
            </a>
          </h3>
          <div className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            {domain && <span className="mr-2">({domain})</span>}
            {hit.points ?? 0} points by {hit.author || 'unknown'} {timeAgo(hit.created_at)} ·{' '}
            <a
              className="underline decoration-dotted"
              href={`https://news.ycombinator.com/item?id=${hit.objectID}`}
              target="_blank"
              rel="noreferrer"
            >
              {hit.num_comments ?? 0} comments
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}
