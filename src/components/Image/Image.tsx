import { useTheme } from '@emotion/react';
import { useState, type CSSProperties, type ImgHTMLAttributes } from 'react';

export interface ImageProps extends Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  'alt' | 'src'
> {
  src: string;
  alt: string;
  fallbackSrc?: string;
  fit?: CSSProperties['objectFit'];
  position?: CSSProperties['objectPosition'];
  radius?: 'none' | 'small' | 'large' | 'circle';
}

export default function Image({
  src,
  alt,
  fallbackSrc,
  fit = 'cover',
  position = 'center',
  radius = 'none',
  width,
  height,
  onError,
  ...props
}: ImageProps) {
  const theme = useTheme();
  const [failedSource, setFailedSource] = useState<string>();
  const source = failedSource === src && fallbackSrc ? fallbackSrc : src;
  const radii = {
    none: 0,
    small: theme.spacing[1],
    large: theme.spacing[3],
    circle: '50%',
  };

  return (
    <img
      {...props}
      src={source}
      srcSet={source === src ? props.srcSet : undefined}
      alt={alt}
      width={width}
      height={height}
      onError={(event) => {
        if (source === src && fallbackSrc && src !== fallbackSrc)
          setFailedSource(src);
        onError?.(event);
      }}
      css={{
        display: 'block',
        maxWidth: '100%',
        objectFit: fit,
        objectPosition: position,
        borderRadius: radii[radius],
        backgroundColor: theme.color.slate100,
      }}
    />
  );
}
