import { Play } from 'lucide-react'
import { useState } from 'react'

/** Lightweight YouTube embed: shows the thumbnail and only loads the player on click. */
export function YouTube({ id, title, className = '', big = false }: { id: string; title: string; className?: string; big?: boolean }) {
  const [play, setPlay] = useState(false)
  return (
    <div className={`group/yt relative aspect-video overflow-hidden bg-ink ${className}`}>
      {play ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlay(true)} className="absolute inset-0 h-full w-full" data-cursor="play" aria-label={`Play video: ${title}`}>
          <img
            src={`https://i.ytimg.com/vi/${id}/${big ? 'maxresdefault' : 'hqdefault'}.jpg`}
            onError={(e) => {
              const img = e.currentTarget
              if (!img.src.includes('hqdefault')) img.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
            }}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.2,.9,.1,1)] group-hover/yt:scale-[1.06]"
          />
          <span
            className={`absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center border-[3px] border-ink bg-volt text-ink shadow-hard transition-transform duration-300 group-hover/yt:-rotate-6 group-hover/yt:scale-110 ${big ? 'h-20 w-20' : 'h-12 w-12'}`}
          >
            <Play size={big ? 32 : 20} fill="currentColor" strokeWidth={0} />
          </span>
        </button>
      )}
    </div>
  )
}
