import type { ColorpickerProps } from './Colorpicker';

const primary = [
  { label: 'Red', value: '#d42638' },
  { label: 'Yellow', value: '#ffd248' },
  { label: 'Blue', value: '#2158cc' },
];
const cool = [
  { label: 'Lagoon', value: '#248e86' },
  { label: 'Sky', value: '#81c7e8' },
  { label: 'Indigo', value: '#413b82' },
];
const neutrals = [
  { label: 'White', value: '#ffffff' },
  { label: 'Light gray', value: '#cccccc' },
  { label: 'Charcoal', value: '#333333' },
  { label: 'Black', value: '#000000' },
];

const fixture = (props: ColorpickerProps, initial: string = '#000000') => ({
  props,
  initial,
});

export const scenarios = {
  Default: fixture({ label: 'Choose a color' }),
  ExplicitBlack: fixture({ label: 'Text color', defaultValue: '#000000' }),
  WhiteSwatch: fixture(
    { label: 'Background color', defaultValue: '#ffffff' },
    '#ffffff',
  ),
  BrandBlue: fixture(
    { label: 'Brand accent', defaultValue: '#3578d1' },
    '#3578d1',
  ),
  DeepViolet: fixture(
    { label: 'Accent color', defaultValue: '#55248c' },
    '#55248c',
  ),
  SignalRed: fixture(
    { label: 'Alert color', defaultValue: '#c1353f' },
    '#c1353f',
  ),
  LimeGreen: fixture(
    { label: 'Status indicator', defaultValue: '#96d650' },
    '#96d650',
  ),
  Amber: fixture(
    { label: 'Warning color', defaultValue: '#f5ae34' },
    '#f5ae34',
  ),
  DarkNeutral: fixture(
    { label: 'Navigation backdrop', defaultValue: '#26313f' },
    '#26313f',
  ),
  PastelPink: fixture(
    { label: 'Campaign color', defaultValue: '#f5b8d2' },
    '#f5b8d2',
  ),
  MutedTeal: fixture(
    { label: 'Chart series', defaultValue: '#5e968f' },
    '#5e968f',
  ),
  UppercaseValue: fixture(
    { label: 'Imported color', defaultValue: '#47BAE2' },
    '#47bae2',
  ),
  Shorthand: fixture(
    { label: 'Shorthand color', defaultValue: '#abc' },
    '#aabbcc',
  ),
  UppercaseShorthand: fixture(
    { label: 'Shorthand color', defaultValue: '#A0C' },
    '#aa00cc',
  ),
  InvalidValueFallback: fixture({
    label: 'Unsupported color syntax',
    defaultValue: 'red',
  }),
  EmptyValueFallback: fixture({ label: 'No saved color', defaultValue: '' }),
  HiddenReadout: fixture(
    { label: 'Badge color', defaultValue: '#2158cc', showValue: false },
    '#2158cc',
  ),
  Disabled: fixture({ label: 'Managed color', disabled: true }),
  DisabledPrefilled: fixture(
    { label: 'Managed accent', defaultValue: '#413b82', disabled: true },
    '#413b82',
  ),
  Inverted: fixture({ label: 'Choose a color', inverted: true }),
  InvertedLightColor: fixture(
    { label: 'Foreground', inverted: true, defaultValue: '#ffffff' },
    '#ffffff',
  ),
  InvertedDarkColor: fixture(
    { label: 'Foreground', inverted: true, defaultValue: '#3b2f55' },
    '#3b2f55',
  ),
  InvertedWithoutReadout: fixture(
    {
      label: 'Badge color',
      inverted: true,
      defaultValue: '#5e968f',
      showValue: false,
    },
    '#5e968f',
  ),
  InvertedDisabled: fixture(
    {
      label: 'Managed accent',
      inverted: true,
      disabled: true,
      defaultValue: '#ffd248',
    },
    '#ffd248',
  ),
  WithDescription: fixture({
    label: 'Text highlight',
    description: 'Changes the highlight color for your workspace.',
  }),
  WithLongDescription: fixture({
    label: 'Brand color',
    description:
      'This color is used for buttons, links, and highlights across the portal and its exported reports.',
  }),
  WithError: fixture(
    {
      label: 'Text color',
      error: 'Choose a darker color for stronger contrast.',
      defaultValue: '#eeeeee',
    },
    '#eeeeee',
  ),
  InvertedError: fixture(
    {
      label: 'Text color',
      error: 'Choose a lighter color for stronger contrast.',
      inverted: true,
      defaultValue: '#273544',
    },
    '#273544',
  ),
  DescriptionAndError: fixture(
    {
      label: 'Chart palette',
      description: 'Choose the primary data series color.',
      error: 'This color is used by another series.',
      defaultValue: '#81c7e8',
    },
    '#81c7e8',
  ),
  Presets: fixture({ label: 'Primary palette', presets: primary }),
  ActivePreset: fixture(
    { label: 'Primary palette', presets: primary, defaultValue: '#ffd248' },
    '#ffd248',
  ),
  CustomColorWithPresets: fixture(
    { label: 'Primary palette', presets: primary, defaultValue: '#b6ece4' },
    '#b6ece4',
  ),
  CoolPresets: fixture(
    { label: 'Cool palette', presets: cool, defaultValue: '#248e86' },
    '#248e86',
  ),
  NeutralPresets: fixture(
    { label: 'Neutral palette', presets: neutrals, defaultValue: '#333333' },
    '#333333',
  ),
  ManyPresets: fixture({
    label: 'Full palette',
    presets: [...primary, ...cool, ...neutrals],
  }),
  SinglePreset: fixture({
    label: 'Organization preset',
    presets: [primary[2]],
  }),
  DisabledPresets: fixture(
    {
      label: 'Managed palette',
      disabled: true,
      presets: cool,
      defaultValue: '#81c7e8',
    },
    '#81c7e8',
  ),
  InvertedPresets: fixture(
    {
      label: 'Neutral palette',
      inverted: true,
      presets: neutrals,
      defaultValue: '#cccccc',
    },
    '#cccccc',
  ),
  PresetsWithoutReadout: fixture({
    label: 'Profile color',
    presets: primary,
    showValue: false,
  }),
  PresetsWithError: fixture(
    {
      label: 'Contrast check',
      presets: neutrals,
      error: 'Avoid a white swatch on a white background.',
      defaultValue: '#ffffff',
    },
    '#ffffff',
  ),
  LocalizedLabel: fixture(
    {
      label: 'Cor do perfil',
      description: 'Escolha uma cor para o seu perfil.',
      defaultValue: '#248e86',
    },
    '#248e86',
  ),
  RightToLeftLabel: fixture(
    { label: 'لون العلامة التجارية', defaultValue: '#55248c' },
    '#55248c',
  ),
  ExplicitId: fixture(
    { label: 'Theme accent', id: 'theme-accent', defaultValue: '#248e86' },
    '#248e86',
  ),
  ControlledColor: fixture(
    { label: 'Controlled shade', value: '#81c7e8' },
    '#81c7e8',
  ),
  ControlledPresets: fixture(
    { label: 'Controlled palette', value: '#ffd248', presets: primary },
    '#ffd248',
  ),
  ControlledOverridesDefault: fixture(
    {
      label: 'Current palette',
      value: '#413b82',
      defaultValue: '#ffffff',
      presets: cool,
    },
    '#413b82',
  ),
  KeyboardPreset: fixture({ label: 'Accessible palette', presets: primary }),
  FormName: fixture(
    { label: 'Form accent', name: 'accent', defaultValue: '#413b82' },
    '#413b82',
  ),
  FormReset: fixture(
    {
      label: 'Form palette',
      name: 'accent',
      presets: primary,
      defaultValue: '#ffd248',
    },
    '#ffd248',
  ),
  FormDisabledExclusion: fixture(
    {
      label: 'Organization color',
      name: 'accent',
      defaultValue: '#81c7e8',
      disabled: true,
    },
    '#81c7e8',
  ),
};
