import { useTheme } from '@emotion/react';
import type { CSSProperties, VideoHTMLAttributes } from 'react';

export interface VideoSource {
  src: string;
  type?: string;
}

export interface VideoTrack {
  src: string;
  kind: 'subtitles' | 'captions' | 'descriptions' | 'chapters' | 'metadata';
  srcLang?: string;
  label?: string;
  default?: boolean;
}

export interface VideoProps extends Omit<
  VideoHTMLAttributes<HTMLVideoElement>,
  'children'
> {
  label: string;
  sources?: readonly VideoSource[];
  tracks?: readonly VideoTrack[];
  fit?: CSSProperties['objectFit'];
  position?: CSSProperties['objectPosition'];
  rounded?: boolean;
  fallbackHref?: string;
}

export default function Video({
  label,
  sources = [],
  tracks = [],
  controls = true,
  playsInline = true,
  preload = 'metadata',
  fit = 'contain',
  position = 'center',
  rounded = false,
  fallbackHref,
  ...props
}: VideoProps) {
  const theme = useTheme();
  return (
    <video
      {...props}
      aria-label={label}
      controls={controls}
      playsInline={playsInline}
      preload={preload}
      css={{
        display: 'block',
        maxWidth: '100%',
        backgroundColor: theme.color.slate900,
        objectFit: fit,
        objectPosition: position,
        borderRadius: rounded ? theme.spacing[3] : 0,
      }}
    >
      {sources.map((source) => (
        <source key={source.src} {...source} />
      ))}
      {tracks.map((track) => (
        <track key={track.src} {...track} />
      ))}
      {fallbackHref ? (
        <a href={fallbackHref}>Download the video</a>
      ) : (
        'Your browser does not support video.'
      )}
    </video>
  );
}
