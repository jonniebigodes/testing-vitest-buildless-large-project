import { useTheme } from "@emotion/react";

export interface TimelineItem {
  title: string;
  description?: string;
  time?: { label: string; dateTime: string };
  status?: "completed" | "current" | "upcoming" | "failed";
  action?: { label: string; href: string };
}

export interface TimelineProps {
  items: readonly TimelineItem[];
  label?: string;
  density?: "compact" | "comfortable";
  reverse?: boolean;
  showStatus?: boolean;
}

export default function Timeline({
  items,
  label = "Timeline",
  density = "comfortable",
  reverse = false,
  showStatus = false,
}: TimelineProps) {
  const theme = useTheme();
  const { color, spacing } = theme;
  const markers = {
    completed: { color: color.green600, label: "Completed" },
    current: { color: color.blue600, label: "Current" },
    upcoming: { color: color.slate500, label: "Upcoming" },
    failed: { color: color.orange600, label: "Failed" },
  };
  const orderedItems = reverse ? items.toReversed() : items;

  return (
    <ol
      role="list"
      aria-label={label}
      css={{
        margin: 0,
        padding: 0,
        maxWidth: "min(34rem, 88vw)",
        listStyle: "none",
        fontFamily: theme.fontFamily.sans,
        fontSize: theme.fontSize[14],
        color: color.slate900,
        overflowWrap: "anywhere",
      }}
    >
      {orderedItems.map(({ title, description, time, status = "completed", action }, index) => {
        const marker = markers[status];
        return (
          <li
            key={`${index}:${title}`}
            aria-current={status === "current" ? "step" : undefined}
            css={{
              position: "relative",
              paddingInlineStart: spacing[6],
              "&:not(:last-child)": {
                paddingBlockEnd: density === "compact" ? spacing[3] : spacing[6],
                "&::before": {
                  content: '""',
                  position: "absolute",
                  insetInlineStart: "5px",
                  insetBlockStart: "10px",
                  insetBlockEnd: "-5px",
                  width: 2,
                  backgroundColor: color.slate300,
                },
              },
            }}
          >
            <span
              aria-hidden="true"
              css={{
                boxSizing: "border-box",
                position: "absolute",
                insetInlineStart: 0,
                insetBlockStart: "3px",
                width: spacing[3],
                height: spacing[3],
                border: `2px solid ${marker.color}`,
                borderRadius: "50%",
                backgroundColor: status === "upcoming" ? color.white : marker.color,
              }}
            />
            <strong css={{ display: "block", fontWeight: theme.fontWeight.bold }}>{title}</strong>
            {time && (
              <time
                dateTime={time.dateTime}
                css={{ display: "block", color: color.slate600, fontSize: theme.fontSize[12] }}
              >
                {time.label}
              </time>
            )}
            {description && <p css={{ margin: `${spacing[1]} 0` }}>{description}</p>}
            <span
              css={showStatus
                ? { display: "block", color: color.slate700, fontSize: theme.fontSize[12] }
                : { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }}
            >
              {marker.label}
            </span>
            {action && (
              <a href={action.href} css={{ color: color.blue600, textUnderlineOffset: "0.15em" }}>
                {action.label}
              </a>
            )}
          </li>
        );
      })}
    </ol>
  );
}
