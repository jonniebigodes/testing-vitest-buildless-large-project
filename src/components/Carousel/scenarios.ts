import type { CarouselProps, CarouselSlide } from "./Carousel";

const travel: CarouselSlide[] = [
  {
    id: "coast",
    title: "Pacific coast",
    description: "Ocean cliffs and trailheads.",
  },
  {
    id: "forest",
    title: "Cedar forest",
    description: "A shaded, winding path.",
  },
  {
    id: "summit",
    title: "Granite summit",
    description: "A clear view above the trees.",
  },
];
const gallery: CarouselSlide[] = [
  { id: "irises", title: "Blue irises" },
  { id: "cedars", title: "Autumn cedars" },
  { id: "shore", title: "Rocky shore" },
  { id: "plaza", title: "Rainy plaza" },
  { id: "orchard", title: "Winter orchard" },
];
const onboarding: CarouselSlide[] = [
  {
    id: "connect",
    title: "Connect a calendar",
    description: "Keep project milestones in view.",
  },
  {
    id: "invite",
    title: "Invite collaborators",
    description: "Give teammates access to this workspace.",
  },
  {
    id: "review",
    title: "Review preferences",
    description: "Choose how and when to receive updates.",
  },
];
const seasons: CarouselSlide[] = [
  { id: "spring", title: "Spring" },
  { id: "summer", title: "Summer" },
  { id: "autumn", title: "Autumn" },
  { id: "winter", title: "Winter" },
];
const features: CarouselSlide[] = [
  {
    id: "saved",
    title: "Saved filters",
    description: "Open a favorite search with one click.",
  },
  {
    id: "batch",
    title: "Batch editing",
    description: "Update a whole selection together.",
  },
];
const longSlides: CarouselSlide[] = [
  {
    id: "terms",
    title: "Terms for reservations placed through the visitor information desk",
    description:
      "Check cancellation windows and accessibility options before booking a guided visit.",
  },
  {
    id: "changes",
    title: "Changes after a reservation is confirmed",
    description: "Contact the visitor information desk to update the booking.",
  },
];
const compact = { size: "small" } as const;
const large = { size: "large" } as const;
const withoutIndicators = { showIndicators: false } as const;

export const scenarios = {
  Default: { label: "Trail highlights", slides: travel },
  Empty: { label: "Empty gallery", slides: [] },
  Single: { label: "Featured walk", slides: travel.slice(0, 1) },
  SingleLoop: {
    label: "Only one feature",
    slides: features.slice(0, 1),
    loop: true,
    tone: "green",
  },
  TwoSlides: { label: "What's new", slides: features, tone: "purple" },
  TwoSlidesLast: { label: "Feature update", slides: features, defaultIndex: 1 },
  MiddleSlide: { label: "Continue the trail", slides: travel, defaultIndex: 1 },
  LastSlide: { label: "Finish the trail", slides: travel, defaultIndex: 2 },
  FirstLoop: { label: "Looping trail", slides: travel, loop: true },
  LastLoop: {
    label: "Wrap the trail",
    slides: travel,
    loop: true,
    defaultIndex: 2,
  },
  MiddleLoop: {
    label: "Explore in either direction",
    slides: travel,
    loop: true,
    defaultIndex: 1,
  },
  BelowRange: {
    label: "Imported trail position",
    slides: travel,
    defaultIndex: -2,
  },
  AboveRange: {
    label: "Restored trail position",
    slides: travel,
    defaultIndex: 9,
  },
  FractionalIndex: {
    label: "Rounded imported index",
    slides: seasons,
    defaultIndex: 1.7,
    tone: "neutral",
  },
  ControlledFirst: { label: "Shared trail", slides: travel, activeIndex: 0 },
  ControlledMiddle: { label: "Synced trail", slides: travel, activeIndex: 1 },
  ControlledLast: { label: "Pinned finish", slides: travel, activeIndex: 2 },
  ControlledLoop: {
    label: "Shared gallery",
    slides: gallery,
    activeIndex: 4,
    loop: true,
  },
  ControlledOverridesDefault: {
    label: "Restored onboarding",
    slides: onboarding,
    defaultIndex: 2,
    activeIndex: 0,
  },
  NoIndicators: {
    label: "Simple gallery",
    slides: gallery,
    ...withoutIndicators,
  },
  NoIndicatorsMiddle: {
    label: "Current gallery item",
    slides: gallery,
    defaultIndex: 2,
    ...withoutIndicators,
  },
  NoIndicatorsLast: {
    label: "Last gallery item",
    slides: gallery,
    defaultIndex: 4,
    ...withoutIndicators,
  },
  NoIndicatorsLoop: {
    label: "Round-trip gallery",
    slides: gallery,
    defaultIndex: 4,
    loop: true,
    ...withoutIndicators,
  },
  Compact: { label: "Compact examples", slides: features, ...compact },
  CompactNoIndicators: {
    label: "Small feature picker",
    slides: features,
    ...compact,
    ...withoutIndicators,
  },
  CompactManyIndicators: {
    label: "Small gallery",
    slides: gallery,
    ...compact,
    defaultIndex: 2,
  },
  CompactGreen: {
    label: "Quick route preview",
    slides: travel,
    ...compact,
    tone: "green",
  },
  CompactPurple: {
    label: "Getting started cards",
    slides: onboarding,
    ...compact,
    tone: "purple",
  },
  Wide: { label: "Showcase", slides: gallery, ...large },
  WideLast: {
    label: "Final painting",
    slides: gallery,
    ...large,
    defaultIndex: 4,
  },
  WideGreen: {
    label: "Wide trail cards",
    slides: travel,
    ...large,
    tone: "green",
  },
  WidePurple: {
    label: "Onboarding overview",
    slides: onboarding,
    ...large,
    tone: "purple",
  },
  Green: {
    label: "Scenic viewpoints",
    slides: travel,
    tone: "green",
    defaultIndex: 1,
  },
  Purple: {
    label: "Workspace onboarding",
    slides: onboarding,
    tone: "purple",
    defaultIndex: 1,
  },
  Neutral: {
    label: "Photography collection",
    slides: gallery,
    tone: "neutral",
  },
  NeutralSelected: {
    label: "Seasonal photos",
    slides: seasons,
    tone: "neutral",
    defaultIndex: 3,
  },
  TitlesOnly: { label: "Season picker", slides: seasons },
  DifferentDescriptions: {
    label: "Feature and placeholder",
    slides: [features[0], seasons[0], travel[2]],
  },
  LongTitle: { label: "Reservation details", slides: longSlides },
  LongTextCompact: {
    label: "Reservation help",
    slides: longSlides,
    ...compact,
    defaultIndex: 1,
  },
  LongTextWide: {
    label: "Reservation guidance",
    slides: longSlides,
    ...large,
    tone: "neutral",
  },
  KeyboardNext: { label: "Browse by key", slides: travel },
  KeyboardPrevious: {
    label: "Review a previous slide",
    slides: travel,
    defaultIndex: 1,
  },
  KeyboardHome: {
    label: "First painting shortcut",
    slides: gallery,
    defaultIndex: 3,
  },
  KeyboardEnd: {
    label: "Last painting shortcut",
    slides: gallery,
    defaultIndex: 1,
  },
  KeyboardLoop: {
    label: "Keyboard wraparound",
    slides: seasons,
    defaultIndex: 3,
    loop: true,
  },
  IndicatorJump: {
    label: "Jump to a given painting",
    slides: gallery,
    defaultIndex: 1,
  },
  IndicatorStaysSelected: {
    label: "Select current indicator",
    slides: seasons,
    defaultIndex: 2,
  },
  MixedCollection: {
    label: "Gallery and trail recommendations",
    slides: [gallery[0], travel[0], features[1], gallery[4]],
    tone: "green",
    defaultIndex: 2,
  },
  SevenSlides: {
    label: "All featured paintings and updates",
    slides: [...gallery, ...features],
    defaultIndex: 4,
    ...large,
  },
} satisfies Record<string, CarouselProps>;
