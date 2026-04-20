import type { FC } from 'hono/jsx';
import { VideoEmbed } from '../components/VideoEmbed';
import type { Video } from '../db/types';

export const Videos: FC<{ videos: Video[] }> = ({ videos }) => (
  <>
    <section>
      <h1>Videos</h1>
      <p class="lede">
        Hand-picked Naafiri jungle VODs and guides, recent first. Thumbnails load immediately;
        clicking plays the video in place (privacy-friendly — no YouTube request until you click).
      </p>
    </section>
    <section>
      {videos.length === 0 ? (
        <p class="lede">
          No videos yet. Add rows to the <code>video</code> D1 table to populate this page.
        </p>
      ) : (
        <div class="video-grid">
          {videos.map((v) => (
            <VideoEmbed video={v} />
          ))}
        </div>
      )}
    </section>
  </>
);
