import { useTheme } from '@emotion/react';
import { useMemo, useState, type MouseEvent } from 'react';
import { encodeQRCode } from './encode';

interface QRCodeDisplayProps {
  label?: string;
  size?: number;
  /** Filename to use when downloading the QR code. Omit to hide the link. */
  downloadName?: string;
}

export type QRCodeProps = QRCodeDisplayProps & (
  | {
    /** Text or URL. Supports UTF-8 byte mode with level L error correction. */
    value: string;
    tone?: 'black' | 'slate' | 'blue' | 'purple';
    src?: never;
  }
  | {
    /** URL of an existing QR image. Remote hosts must allow CORS for downloads. */
    src: string;
    value?: never;
    tone?: never;
  }
);

export default function QRCode({
  src, value, label = 'QR code', size = 176, tone = 'black', downloadName,
}: QRCodeProps) {
  const t = useTheme();
  const matrix = useMemo(() => value === undefined ? null : encodeQRCode(value), [value]);
  const [downloadFailed, setDownloadFailed] = useState(false);
  const imageStyles = { display: 'block', maxWidth: '100%', height: 'auto' };
  let graphic;
  let downloadUrl;

  async function downloadImage(event: MouseEvent<HTMLAnchorElement>) {
    const url = new URL(event.currentTarget.href);
    if (url.origin === window.location.origin || url.protocol === 'data:' || url.protocol === 'blob:') return;

    event.preventDefault();
    setDownloadFailed(false);
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Image request failed with status ${response.status}`);

      const objectUrl = URL.createObjectURL(await response.blob());
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = downloadName ?? '';
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    } catch {
      setDownloadFailed(true);
    }
  }

  if (src !== undefined) {
    graphic = <img src={src} alt={label} width={size} height={size} css={imageStyles} />;
    downloadUrl = src;
  } else if (matrix) {
    const quiet = 4;
    const dimension = matrix.length + quiet * 2;
    const path = matrix.flatMap((row, y) =>
      Array.from(row, (dark, x) => dark ? `M${x + quiet} ${y + quiet}h1v1h-1z` : ''),
    ).join('');
    const fill = { black: t.color.black, slate: t.color.slate900, blue: t.color.blue600, purple: t.color.purple600 }[tone];
    graphic = (
      <svg
        role="img"
        aria-label={label}
        viewBox={`0 0 ${dimension} ${dimension}`}
        width={size}
        height={size}
        shapeRendering="crispEdges"
        css={imageStyles}
      >
        <rect width={dimension} height={dimension} fill="white" />
        <path d={path} fill={fill} />
      </svg>
    );
    if (downloadName) {
      const markup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dimension} ${dimension}" shape-rendering="crispEdges"><rect width="${dimension}" height="${dimension}" fill="white"/><path fill="${fill}" d="${path}"/></svg>`;
      downloadUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;
    }
  } else {
    return <p role="status" css={{ fontFamily: t.fontFamily.sans, color: t.color.slate700 }}>
      {value ? 'This QR code needs a shorter value.' : 'Enter a value to generate a QR code.'}
    </p>;
  }

  return (
    <div css={{ display: 'inline-grid', justifyItems: 'start', gap: t.spacing[2], maxWidth: '100%', fontFamily: t.fontFamily.sans }}>
      {graphic}
      {downloadName && <a
        href={downloadUrl}
        download={downloadName}
        onClick={src === undefined ? undefined : downloadImage}
        css={{ color: t.color.blue600 }}
      >Download QR code</a>}
      {downloadFailed && <p role="status">The QR code could not be downloaded.</p>}
    </div>
  );
}
