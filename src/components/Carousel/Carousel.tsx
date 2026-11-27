import { useTheme } from "@emotion/react";
import { useState } from "react";

export interface CarouselSlide {
  id: string;
  title: string;
  description?: string;
}

export interface CarouselProps {
  label: string;
  slides: readonly CarouselSlide[];
  activeIndex?: number;
  defaultIndex?: number;
  onSlideChange?: (index: number) => void;
  loop?: boolean;
  showIndicators?: boolean;
  tone?: "blue" | "green" | "purple" | "neutral";
  size?: "small" | "medium" | "large";
}

const widths = { small: "17rem", medium: "23rem", large: "30rem" };

function Carousel({
  label,
  slides,
  activeIndex,
  defaultIndex = 0,
  onSlideChange,
  loop = false,
  showIndicators = true,
  tone = "blue",
  size = "medium",
}: CarouselProps) {
  const theme = useTheme();
  const [internalIndex, setInternalIndex] = useState(defaultIndex);
  const last = slides.length - 1;
  const requestedIndex = activeIndex ?? internalIndex;
  const current = Number.isFinite(requestedIndex)
    ? Math.max(0, Math.min(last, Math.floor(requestedIndex)))
    : 0;
  const slide = slides[current];
  const hasChoices = slides.length > 1;
  const canGoBack = hasChoices && (loop || current > 0);
  const canGoForward = hasChoices && (loop || current < last);
  const colors = {
    blue: [theme.color.blue50, theme.color.blue200],
    green: [theme.color.green50, theme.color.green200],
    purple: [theme.color.purple50, theme.color.purple200],
    neutral: [theme.color.slate50, theme.color.slate300],
  };
  const [surface, border] = colors[tone];
  const buttonStyle = {
    border: `1px solid ${theme.color.slate400}`,
    borderRadius: theme.spacing[1],
    padding: `${theme.spacing[1]} ${theme.spacing[2]}`,
    minHeight: theme.spacing[6],
    backgroundColor: theme.color.white,
    color: theme.color.slate800,
    font: "inherit",
    cursor: "pointer",
    "&:disabled": { cursor: "not-allowed", opacity: 0.55 },
    "&:focus-visible": { outline: `2px solid ${theme.color.blue600}` },
  };

  function select(index: number) {
    if (!slide || index === current) return;
    if (activeIndex === undefined) setInternalIndex(index);
    onSlideChange?.(index);
  }

  return (
    <section
      aria-label={label}
      aria-roledescription="carousel"
      css={{
        maxWidth: "100%",
        width: widths[size],
        display: "grid",
        gap: theme.spacing[2],
        color: theme.color.slate900,
        fontFamily: theme.fontFamily.sans,
        fontSize: theme.fontSize[14],
      }}
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || !hasChoices)
          return;
        switch (event.key) {
          case "ArrowLeft":
            event.preventDefault();
            if (canGoBack) select(current === 0 ? last : current - 1);
            break;
          case "ArrowRight":
            event.preventDefault();
            if (canGoForward) select(current === last ? 0 : current + 1);
            break;
          case "Home":
            event.preventDefault();
            select(0);
            break;
          case "End":
            event.preventDefault();
            select(last);
            break;
        }
      }}
    >
      <div aria-live="polite">
        {slide ? (
          <article
            role="group"
            aria-roledescription="slide"
            aria-label={`${current + 1} of ${slides.length}`}
            css={{
              display: "grid",
              alignContent: "center",
              gap: theme.spacing[2],
              minHeight: theme.spacing[32],
              padding: theme.spacing[5],
              border: `1px solid ${border}`,
              borderRadius: theme.spacing[2],
              backgroundColor: surface,
              overflowWrap: "anywhere",
            }}
          >
            <h2 css={{ margin: 0, fontSize: theme.fontSize[20] }}>
              {slide.title}
            </h2>
            {slide.description && (
              <p css={{ margin: 0, color: theme.color.slate700 }}>
                {slide.description}
              </p>
            )}
          </article>
        ) : (
          <p css={{ margin: 0, padding: theme.spacing[3] }}>
            No slides available
          </p>
        )}
      </div>
      {slide && (
        <div
          css={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: theme.spacing[2],
          }}
        >
          <button
            type="button"
            css={buttonStyle}
            disabled={!canGoBack}
            onClick={() => select(current === 0 ? last : current - 1)}
          >
            Previous slide
          </button>
          {showIndicators && hasChoices && (
            <div
              role="group"
              aria-label="Choose slide"
              css={{ display: "flex", flexWrap: "wrap", gap: theme.spacing[1] }}
            >
              {slides.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={current === index ? "true" : undefined}
                  css={[
                    buttonStyle,
                    {
                      minWidth: theme.spacing[6],
                      color:
                        current === index
                          ? theme.color.white
                          : theme.color.slate800,
                      backgroundColor:
                        current === index
                          ? theme.color.blue600
                          : theme.color.white,
                    },
                  ]}
                  onClick={() => select(index)}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          )}
          <button
            type="button"
            css={buttonStyle}
            disabled={!canGoForward}
            onClick={() => select(current === last ? 0 : current + 1)}
          >
            Next slide
          </button>
        </div>
      )}
    </section>
  );
}

export default Carousel;
