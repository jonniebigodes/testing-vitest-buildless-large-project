import { useTheme } from '@emotion/react';
import { useId, type ReactNode } from 'react';
import Image, { type ImageProps } from '../Image/Image';

export interface CardProps {
  title: string;
  description?: ReactNode;
  eyebrow?: string;
  media?: Pick<ImageProps, 'src' | 'alt'>;
  children?: ReactNode;
  footer?: ReactNode;
  href?: string;
  orientation?: 'vertical' | 'horizontal';
  variant?: 'outlined' | 'elevated' | 'filled';
  density?: 'compact' | 'comfortable' | 'spacious';
  inverted?: boolean;
  headingLevel?: 2 | 3 | 4;
}

export default function Card({
  title,
  description,
  eyebrow,
  media,
  children,
  footer,
  href,
  orientation = 'vertical',
  variant = 'outlined',
  density = 'comfortable',
  inverted = false,
  headingLevel = 2,
}: CardProps) {
  const theme = useTheme();
  const headingId = useId();
  const Heading = headingLevel === 2 ? 'h2' : headingLevel === 3 ? 'h3' : 'h4';
  const horizontal = orientation === 'horizontal' && Boolean(media);
  const padding = {
    compact: theme.spacing[3],
    comfortable: theme.spacing[4],
    spacious: theme.spacing[6],
  }[density];
  const background = inverted
    ? theme.color.slate800
    : variant === 'filled'
      ? theme.color.slate100
      : theme.color.white;
  const borderColor = inverted ? theme.color.slate600 : theme.color.slate300;
  const textColor = inverted ? theme.color.white : theme.color.slate900;
  const detailColor = inverted ? theme.color.slate300 : theme.color.slate600;
  const accentColor = inverted ? theme.color.blue300 : theme.color.blue600;
  const hasFooter = footer != null;

  return (
    <article
      aria-labelledby={headingId}
      css={{
        display: 'grid',
        gridTemplateColumns: horizontal
          ? 'minmax(72px, 1fr) minmax(0, 2fr)'
          : 'minmax(0, 1fr)',
        width: '100%',
        boxSizing: 'border-box',
        overflow: 'hidden',
        border: `1px solid ${variant === 'outlined' ? borderColor : 'transparent'}`,
        borderRadius: theme.spacing[3],
        backgroundColor: background,
        boxShadow:
          variant === 'elevated'
            ? `0 4px 16px ${theme.color.blackTr10}`
            : undefined,
        color: textColor,
        fontFamily: theme.fontFamily.sans,
      }}
    >
      {media && (
        <Image
          {...media}
          css={{
            width: '100%',
            minHeight: horizontal ? '100%' : 0,
            height: horizontal ? 0 : 'auto',
            aspectRatio: horizontal ? undefined : '16 / 9',
          }}
        />
      )}
      <div css={{ minWidth: 0, padding, overflowWrap: 'anywhere' }}>
        {eyebrow && (
          <p
            css={{
              margin: `0 0 ${theme.spacing[1]}`,
              color: accentColor,
              fontSize: theme.fontSize[12],
              fontWeight: theme.fontWeight.bold,
            }}
          >
            {eyebrow}
          </p>
        )}
        <Heading
          id={headingId}
          css={{
            margin: 0,
            fontSize:
              density === 'compact' ? theme.fontSize[16] : theme.fontSize[20],
            fontWeight: theme.fontWeight.bold,
          }}
        >
          {href ? (
            <a
              href={href}
              css={{ color: 'inherit', textUnderlineOffset: theme.spacing[1] }}
            >
              {title}
            </a>
          ) : (
            title
          )}
        </Heading>
        {description && (
          <div
            css={{
              marginTop: theme.spacing[2],
              color: detailColor,
              fontSize: theme.fontSize[14],
            }}
          >
            {description}
          </div>
        )}
        {children != null && (
          <div css={{ marginTop: theme.spacing[3] }}>{children}</div>
        )}
        {hasFooter && (
          <footer
            css={{
              marginTop: theme.spacing[3],
              paddingTop: theme.spacing[3],
              borderTop: `1px solid ${borderColor}`,
            }}
          >
            {footer}
          </footer>
        )}
      </div>
    </article>
  );
}
