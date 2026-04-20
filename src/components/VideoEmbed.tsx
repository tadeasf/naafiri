import type { FC } from 'hono/jsx';
import type { Video } from '../db/types';

export const VideoEmbed: FC<{ video: Video }> = ({ video }) => (
  <article class="video">
    <a
      class="video-facade"
      href={`https://www.youtube.com/watch?v=${encodeURIComponent(video.youtube_id)}`}
      target="_blank"
      rel="noopener noreferrer"
      data-youtube-id={video.youtube_id}
      aria-label={`Play: ${video.title}`}
    >
      <img
        src={`https://i.ytimg.com/vi/${encodeURIComponent(video.youtube_id)}/hqdefault.jpg`}
        alt=""
        width="480"
        height="270"
        loading="lazy"
      />
    </a>
    <div class="video-meta">
      <div class="video-title">{video.title}</div>
      <div class="video-author">
        {video.author} · {video.published_at}
      </div>
      {video.note ? <div class="video-note">{video.note}</div> : null}
    </div>
  </article>
);
