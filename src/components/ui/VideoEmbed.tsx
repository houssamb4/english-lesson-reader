import { useState } from 'react'
import { ArrowUpRight, Play } from 'lucide-react'
import type { LessonVideo } from '../../data/lesson'
import { cx } from '../../lib/cx'

type VideoEmbedProps = {
  video: LessonVideo
  caption?: string
  className?: string
}

function posterFor(id: string, format: LessonVideo['format']): string {
  return `https://i.ytimg.com/vi/${id}/${format === 'short' ? 'hqdefault' : 'maxresdefault'}.jpg`
}

export function VideoEmbed({ video, caption, className }: VideoEmbedProps) {
  const [playing, setPlaying] = useState(false)
  const [poster, setPoster] = useState(() => posterFor(video.id, video.format))
  const fallbackPoster = posterFor(video.id, 'short')

  return (
    <figure className={cx('video-embed', className)}>
      <div className={cx('video-frame', video.format === 'short' && 'video-frame--short')}>
        {playing ? (
          <iframe
            className="video-frame__iframe"
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="video-frame__facade"
            aria-label={`Play video: ${video.title}`}
            onClick={() => setPlaying(true)}
          >
            <img
              className="video-frame__poster"
              src={poster}
              alt=""
              loading="lazy"
              onError={() => {
                if (poster !== fallbackPoster) setPoster(fallbackPoster)
              }}
            />
            <span className="video-frame__scrim" aria-hidden="true" />
            <span className="video-frame__play" aria-hidden="true">
              <Play size={22} fill="currentColor" />
            </span>
          </button>
        )}
      </div>

      <figcaption className="video-meta">
        <p className="video-meta__title">{video.title}</p>
        <div className="video-meta__row">
          <span className="video-meta__channel">{video.channel}</span>
          <a
            className="video-meta__link"
            href={`https://www.youtube.com/watch?v=${video.id}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Watch on YouTube
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>
        {caption ? <p className="video-meta__caption">{caption}</p> : null}
      </figcaption>
    </figure>
  )
}
