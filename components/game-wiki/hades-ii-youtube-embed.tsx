'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ExternalLink, Play } from 'lucide-react';
import styles from './hades-ii-build.module.css';

export function HadesIIYouTubeEmbed({
  videoId,
  title,
  caption,
  duration,
}: {
  videoId: string;
  title: string;
  caption?: string;
  duration?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const thumbnailUrl = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
  const watchUrl = `https://youtu.be/${videoId}`;

  return (
    <div className={styles.videoCard}>
      <div className={styles.videoFrame}>
        {loaded ? (
          <iframe
            src={embedUrl}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <button
            type="button"
            className={styles.videoTrigger}
            onClick={() => setLoaded(true)}
            aria-label={`Play ${title}`}
          >
            <Image
              src={thumbnailUrl}
              alt={title}
              fill
              unoptimized
              sizes="(max-width: 760px) 100vw, 720px"
              className={styles.videoThumb}
            />
            <span className={styles.videoScrim} aria-hidden="true" />
            <span className={styles.videoPlayBtn} aria-hidden="true">
              <Play size={26} fill="currentColor" />
            </span>
            {duration && (
              <span className={styles.videoDuration}>{duration}</span>
            )}
          </button>
        )}
      </div>
      {(caption || videoId) && (
        <div className={styles.videoCaptionRow}>
          {caption && <p className={styles.videoCaption}>{caption}</p>}
          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.videoExternalLink}
          >
            Watch on YouTube
            <ExternalLink size={12} />
          </a>
        </div>
      )}
    </div>
  );
}
