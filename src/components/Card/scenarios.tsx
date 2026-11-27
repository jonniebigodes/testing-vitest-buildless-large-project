import { mountainPhoto, mountainThumbnail } from '../../assets/component-media';
import type { CardProps } from './Card';

const media = { src: mountainPhoto, alt: 'Snow-covered peaks behind a green ridge' };
const decorativeMedia = { src: mountainPhoto, alt: '' };
const trip: CardProps = {
  title: 'Mountain peaks',
  description: 'Plan an afternoon in the mountains.',
};
const documentCard: CardProps = {
  title: 'Workspace guide',
  description:
    'A reference for setting up your project and inviting teammates.',
};
const featured = (extras: Partial<CardProps> = {}): CardProps => ({
  ...trip,
  media,
  ...extras,
});
const article = (extras: Partial<CardProps> = {}): CardProps => ({
  ...documentCard,
  ...extras,
});

export const scenarios = {
  Default: article(),
  TitleOnly: { title: 'Workspace guide' },
  TitleAndDescription: {
    title: 'Manage notifications',
    description: 'Choose how you want to hear about updates.',
  },
  WithEyebrow: article({ eyebrow: 'Getting started' }),
  WithMedia: featured(),
  DecorativeMedia: featured({ media: decorativeMedia }),
  SmallMediaSource: featured({ media: { ...media, src: mountainThumbnail } }),
  LinkedTitle: article({ href: '#guide' }),
  LinkedMediaCard: featured({ href: '#visit' }),
  ExternalDestination: article({ href: 'https://example.com/guide' }),
  WithFooter: article({ footer: 'Updated this week' }),
  WithContent: article({
    children: (
      <ul>
        <li>Connect an account</li>
        <li>Invite your team</li>
      </ul>
    ),
  }),
  WithFooterAction: article({
    footer: <button type="button">Save guide</button>,
  }),
  WithFooterLinks: featured({ footer: <a href="#itinerary">See itinerary</a> }),
  CompleteTravelCard: featured({
    eyebrow: 'Weekend trip',
    href: '#visit',
    children: 'Allow three hours for the mountain walk.',
    footer: 'Free outdoor activity',
  }),
  Outlined: article({ variant: 'outlined', eyebrow: 'Reference' }),
  Elevated: article({ variant: 'elevated', eyebrow: 'Reference' }),
  Filled: article({ variant: 'filled', eyebrow: 'Reference' }),
  OutlinedWithMedia: featured({ variant: 'outlined', eyebrow: 'Destinations' }),
  ElevatedWithMedia: featured({ variant: 'elevated', eyebrow: 'Destinations' }),
  FilledWithMedia: featured({ variant: 'filled', eyebrow: 'Destinations' }),
  Compact: article({ density: 'compact' }),
  Comfortable: article({ density: 'comfortable' }),
  Spacious: article({ density: 'spacious' }),
  CompactWithMedia: featured({ density: 'compact', footer: '4.2 km loop' }),
  SpaciousWithMedia: featured({ density: 'spacious', footer: '4.2 km loop' }),
  Horizontal: featured({ orientation: 'horizontal' }),
  HorizontalCompact: featured({
    orientation: 'horizontal',
    density: 'compact',
  }),
  HorizontalSpacious: featured({
    orientation: 'horizontal',
    density: 'spacious',
  }),
  HorizontalElevated: featured({
    orientation: 'horizontal',
    variant: 'elevated',
    eyebrow: 'Destinations',
  }),
  HorizontalWithFooter: featured({
    orientation: 'horizontal',
    footer: 'Updated today',
  }),
  HorizontalLinked: featured({ orientation: 'horizontal', href: '#visit' }),
  HorizontalWithoutMedia: article({ orientation: 'horizontal' }),
  Inverted: article({ inverted: true }),
  InvertedFilled: article({
    inverted: true,
    variant: 'filled',
    eyebrow: 'Reference',
  }),
  InvertedElevated: article({
    inverted: true,
    variant: 'elevated',
    footer: 'Draft',
  }),
  InvertedWithMedia: featured({ inverted: true }),
  InvertedHorizontal: featured({
    inverted: true,
    orientation: 'horizontal',
    href: '#visit',
  }),
  InvertedWithActions: article({
    inverted: true,
    footer: <button type="button">Save guide</button>,
  }),
  HeadingLevelThree: article({ headingLevel: 3 }),
  HeadingLevelFour: featured({ headingLevel: 4 }),
  LongTitle: article({
    title: 'A detailed guide to project setup and collaborator permissions',
  }),
  LongDescription: article({
    description:
      'Set up integrations, manage access for individual team members, and use account assignments to keep reports consistent across your organization. Review these settings before publishing.',
  }),
  UnbrokenText: article({
    title:
      'monthly-workspace-overview-for-operational-reports-january-to-december',
  }),
  LocalizedCopy: featured({
    title: 'Picos de montanha',
    description: 'Planeie uma tarde na montanha.',
    eyebrow: 'Destinos',
  }),
  RightToLeftCopy: article({
    title: 'دليل مساحة العمل',
    description: 'ابدأ مشروعك وادعُ أعضاء الفريق.',
  }),
  StatusCard: article({
    title: 'Status',
    eyebrow: 'Service health',
    description: 'All services are operating normally.',
    footer: 'Last updated at 09:00',
  }),
  ProductSummary: article({
    title: 'Starter plan',
    eyebrow: 'Billing',
    description: 'Includes five projects and shared workspaces.',
    children: '$12 per month',
    footer: <a href="#plans">Compare plans</a>,
    variant: 'filled',
  }),
  TripSummary: featured({
    title: 'Mountain trail',
    eyebrow: '2 hour walk',
    orientation: 'horizontal',
    description: 'Follow the marked paths along the ridge.',
    footer: 'Moderate difficulty',
  }),
  KeyboardLink: article({
    title: 'Open workspace guide',
    href: '#workspace-guide',
    footer: 'Reference document',
  }),
} satisfies Record<string, CardProps>;
