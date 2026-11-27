import type { Meta, StoryObj } from '@storybook/react-vite';
import QRCode from './QRCode';
import { qrCases } from './QRCode.scenarios';

const meta = {
  title: 'Components/QRCode',
  component: QRCode,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof QRCode>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: qrCases.Default.props };
export const ImageOnly: Story = { args: qrCases.ImageOnly.props };
export const ImageMini: Story = { args: qrCases.ImageMini.props };
export const ImageLarge: Story = { args: qrCases.ImageLarge.props };
export const ImageCustomDownloadName: Story = { args: qrCases.ImageCustomDownloadName.props };
export const ImageDefaultLabel: Story = { args: qrCases.ImageDefaultLabel.props };
export const TicketDefault: Story = { args: qrCases.TicketDefault.props };
export const TicketMini: Story = { args: qrCases.TicketMini.props };
export const TicketLarge: Story = { args: qrCases.TicketLarge.props };
export const TicketSlate: Story = { args: qrCases.TicketSlate.props };
export const TicketBlue: Story = { args: qrCases.TicketBlue.props };
export const TicketPurple: Story = { args: qrCases.TicketPurple.props };
export const TicketDownload: Story = { args: qrCases.TicketDownload.props };
export const TicketDownloadLarge: Story = { args: qrCases.TicketDownloadLarge.props };
export const SupportDefault: Story = { args: qrCases.SupportDefault.props };
export const SupportMini: Story = { args: qrCases.SupportMini.props };
export const SupportLarge: Story = { args: qrCases.SupportLarge.props };
export const SupportSlate: Story = { args: qrCases.SupportSlate.props };
export const SupportBlue: Story = { args: qrCases.SupportBlue.props };
export const SupportPurple: Story = { args: qrCases.SupportPurple.props };
export const SupportDownload: Story = { args: qrCases.SupportDownload.props };
export const SupportDownloadLarge: Story = { args: qrCases.SupportDownloadLarge.props };
export const LocalizedDefault: Story = { args: qrCases.LocalizedDefault.props };
export const LocalizedMini: Story = { args: qrCases.LocalizedMini.props };
export const LocalizedLarge: Story = { args: qrCases.LocalizedLarge.props };
export const LocalizedSlate: Story = { args: qrCases.LocalizedSlate.props };
export const LocalizedBlue: Story = { args: qrCases.LocalizedBlue.props };
export const LocalizedPurple: Story = { args: qrCases.LocalizedPurple.props };
export const LocalizedDownload: Story = { args: qrCases.LocalizedDownload.props };
export const LocalizedDownloadLarge: Story = { args: qrCases.LocalizedDownloadLarge.props };
export const CalendarDefault: Story = { args: qrCases.CalendarDefault.props };
export const CalendarMini: Story = { args: qrCases.CalendarMini.props };
export const CalendarLarge: Story = { args: qrCases.CalendarLarge.props };
export const CalendarSlate: Story = { args: qrCases.CalendarSlate.props };
export const CalendarBlue: Story = { args: qrCases.CalendarBlue.props };
export const CalendarPurple: Story = { args: qrCases.CalendarPurple.props };
export const CalendarDownload: Story = { args: qrCases.CalendarDownload.props };
export const CalendarDownloadLarge: Story = { args: qrCases.CalendarDownloadLarge.props };
export const WifiDefault: Story = { args: qrCases.WifiDefault.props };
export const WifiMini: Story = { args: qrCases.WifiMini.props };
export const WifiLarge: Story = { args: qrCases.WifiLarge.props };
export const WifiSlate: Story = { args: qrCases.WifiSlate.props };
export const WifiBlue: Story = { args: qrCases.WifiBlue.props };
export const WifiPurple: Story = { args: qrCases.WifiPurple.props };
export const WifiDownload: Story = { args: qrCases.WifiDownload.props };
export const WifiDownloadLarge: Story = { args: qrCases.WifiDownloadLarge.props };
export const VersionOneBoundary: Story = { args: qrCases.VersionOneBoundary.props };
export const VersionFive: Story = { args: qrCases.VersionFive.props };
export const VersionSix: Story = { args: qrCases.VersionSix.props };
export const VersionSeven: Story = { args: qrCases.VersionSeven.props };
export const VersionEight: Story = { args: qrCases.VersionEight.props };
export const VersionNine: Story = { args: qrCases.VersionNine.props };
export const MaxASCII: Story = { args: qrCases.MaxASCII.props };
export const MaxUTF8: Story = { args: qrCases.MaxUTF8.props };
export const OverCapacity: Story = { args: qrCases.OverCapacity.props };
export const Empty: Story = { args: qrCases.Empty.props };
