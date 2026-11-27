import { keyframes, useTheme } from "@emotion/react";

const pulse = keyframes`
  50% { opacity: 0.5; }
`;

export interface SkeletonProps {
  label?: string;
  shape?: "text" | "rectangle" | "circle";
  width?: number | string;
  height?: number | string;
  count?: number;
  direction?: "row" | "column";
  animated?: boolean;
  inverted?: boolean;
  decorative?: boolean;
}

export default function Skeleton({
  label = "Loading",
  shape = "text",
  width,
  height,
  count = 1,
  direction = "column",
  animated = true,
  inverted = false,
  decorative = false,
}: SkeletonProps) {
  const t = useTheme();
  const length = Number.isFinite(count) ? Math.max(1, Math.floor(count)) : 1;
  const widthByShape = {
    text: direction === "row" ? t.spacing[20] : "100%",
    rectangle: t.spacing[48],
    circle: t.spacing[12],
  };
  const heightByShape = { text: t.spacing[3], rectangle: t.spacing[32], circle: undefined };
  const size = width ?? widthByShape[shape];

  return (
    <div
      role={decorative ? undefined : "status"}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative ? true : undefined}
      css={{
        display: "flex",
        flexDirection: direction,
        flexWrap: direction === "row" ? "wrap" : undefined,
        gap: t.spacing[2],
        width: direction === "column" ? "100%" : undefined,
        minWidth: 0,
      }}
    >
      {Array.from({ length }, (_, index) => (
        <span
          key={index}
          aria-hidden="true"
          css={{
            display: "block",
            flexShrink: 0,
            width: shape === "text" && width === undefined && direction === "column" && length > 1 && index === length - 1
              ? "70%"
              : size,
            maxWidth: "100%",
            height: height ?? heightByShape[shape],
            aspectRatio: shape === "circle" ? "1" : undefined,
            borderRadius: shape === "circle" ? "50%" : t.spacing[1],
            backgroundColor: inverted ? t.color.slate700 : t.color.slate200,
            animation: animated ? `${pulse} 1.4s ease-in-out infinite` : "none",
            "@media (prefers-reduced-motion: reduce)": { animation: "none" },
          }}
        />
      ))}
    </div>
  );
}
