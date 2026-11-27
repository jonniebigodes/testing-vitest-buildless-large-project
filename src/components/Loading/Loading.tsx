import { useTheme } from "@emotion/react";
import type { ReactNode } from "react";
import Progress from "../Progress";
import Skeleton from "../Skeleton";
import Spinner from "../Spinner";

export interface LoadingProps {
  label: string;
  description?: string;
  variant?: "spinner" | "progress" | "skeleton";
  progress?: number;
  align?: "start" | "center";
  loading?: boolean;
  animated?: boolean;
  children?: ReactNode;
}

export default function Loading({
  label,
  description,
  variant = "spinner",
  progress,
  align = "center",
  loading = true,
  animated = true,
  children,
}: LoadingProps) {
  const t = useTheme();

  if (!loading) return <>{children}</>;

  return (
    <div
      role="status"
      aria-label={label}
      css={{
        display: "grid",
        justifyItems: align === "start" ? "start" : "center",
        width: "min(24rem, 90vw)",
        maxWidth: "100%",
        boxSizing: "border-box",
        padding: t.spacing[4],
        gap: t.spacing[2],
        backgroundColor: t.color.slate50,
        border: `1px solid ${t.color.slate300}`,
        borderRadius: t.spacing[2],
        color: t.color.slate900,
        textAlign: align,
        fontFamily: t.fontFamily.sans,
      }}
    >
      {variant === "spinner" && <Spinner decorative animated={animated} />}
      <span css={{ fontWeight: t.fontWeight.semibold }}>{label}</span>
      {description && <span css={{ color: t.color.slate600, fontSize: t.fontSize[14] }}>{description}</span>}
      {variant === "progress" && <Progress label={label} value={progress} showLabel={false} />}
      {variant === "skeleton" && <Skeleton decorative count={3} animated={animated} />}
    </div>
  );
}
