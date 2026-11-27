import { chromaticSiteQR } from '../../assets/component-media';
import type { QRCodeProps } from './QRCode';

type ImageCase = { props: Extract<QRCodeProps, { src: string }> };
type GeneratedCase = { props: Extract<QRCodeProps, { value: string }>; modules: number | null };
export type QRCase = ImageCase | GeneratedCase;

const values = {
  Ticket: ["Ticket QR code", "TICKET-2048",21],
  Support: ["Support QR code", "https://example.test/support",25],
  Localized: ["Localized QR code", "Olá, 東京",21],
  Calendar: ["Calendar QR code", "https://example.test/events/team-standup",29],
  Wifi: ["Network QR code", "WIFI:T:nopass;S:Studio Guest;;",25],
} as const;

function example(context: keyof typeof values, mode: "default" | "mini" | "large" | "slate" | "blue" | "purple" | "download" | "downloadLarge"): GeneratedCase {
  const [label, value, modules] = values[context];
  return {
    props: {
      label, value,
      size: mode === 'mini' ? 96 : mode === 'large' || mode === 'downloadLarge' ? 264 : undefined,
      tone: mode === 'blue' || mode === 'purple' || mode === 'slate' ? mode : undefined,
      downloadName: mode === 'download' || mode === 'downloadLarge' ? `${context.toLowerCase()}.svg` : undefined,
    },
    modules,
  };
}

const boundary = (length: number, modules: number | null): GeneratedCase => ({ props: { value: 'x'.repeat(length) }, modules });

const image = {
  src: chromaticSiteQR,
  label: 'QR code for the Chromatic site',
};

export const qrCases = {
  Default: { props: { ...image, downloadName: 'chromatic-site.png' } },
  ImageOnly: { props: image },
  ImageMini: { props: { ...image, size: 96 } },
  ImageLarge: { props: { ...image, size: 264, downloadName: 'chromatic-site.png' } },
  ImageCustomDownloadName: { props: { ...image, downloadName: 'Chromatic site QR.png' } },
  ImageDefaultLabel: { props: { src: chromaticSiteQR } },
  TicketDefault: example('Ticket', 'default'),
  TicketMini: example('Ticket', 'mini'),
  TicketLarge: example('Ticket', 'large'),
  TicketSlate: example('Ticket', 'slate'),
  TicketBlue: example('Ticket', 'blue'),
  TicketPurple: example('Ticket', 'purple'),
  TicketDownload: example('Ticket', 'download'),
  TicketDownloadLarge: example('Ticket', 'downloadLarge'),
  SupportDefault: example('Support', 'default'),
  SupportMini: example('Support', 'mini'),
  SupportLarge: example('Support', 'large'),
  SupportSlate: example('Support', 'slate'),
  SupportBlue: example('Support', 'blue'),
  SupportPurple: example('Support', 'purple'),
  SupportDownload: example('Support', 'download'),
  SupportDownloadLarge: example('Support', 'downloadLarge'),
  LocalizedDefault: example('Localized', 'default'),
  LocalizedMini: example('Localized', 'mini'),
  LocalizedLarge: example('Localized', 'large'),
  LocalizedSlate: example('Localized', 'slate'),
  LocalizedBlue: example('Localized', 'blue'),
  LocalizedPurple: example('Localized', 'purple'),
  LocalizedDownload: example('Localized', 'download'),
  LocalizedDownloadLarge: example('Localized', 'downloadLarge'),
  CalendarDefault: example('Calendar', 'default'),
  CalendarMini: example('Calendar', 'mini'),
  CalendarLarge: example('Calendar', 'large'),
  CalendarSlate: example('Calendar', 'slate'),
  CalendarBlue: example('Calendar', 'blue'),
  CalendarPurple: example('Calendar', 'purple'),
  CalendarDownload: example('Calendar', 'download'),
  CalendarDownloadLarge: example('Calendar', 'downloadLarge'),
  WifiDefault: example('Wifi', 'default'),
  WifiMini: example('Wifi', 'mini'),
  WifiLarge: example('Wifi', 'large'),
  WifiSlate: example('Wifi', 'slate'),
  WifiBlue: example('Wifi', 'blue'),
  WifiPurple: example('Wifi', 'purple'),
  WifiDownload: example('Wifi', 'download'),
  WifiDownloadLarge: example('Wifi', 'downloadLarge'),
  VersionOneBoundary: boundary(17, 21),
  VersionFive: boundary(79, 37),
  VersionSix: boundary(107, 41),
  VersionSeven: boundary(135, 45),
  VersionEight: boundary(155, 49),
  VersionNine: boundary(193, 53),
  MaxASCII: boundary(230, 53),
  MaxUTF8: { props: { value: 'é'.repeat(114) + 'a' }, modules: 53 },
  OverCapacity: boundary(231, null),
  Empty: { props: { value: '' }, modules: null },
} satisfies Record<string, QRCase>;
