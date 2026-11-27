import type { SelectOption, SelectProps } from './Select';
import type { FormScenarioMode } from './FormScenario';

const options = (...labels: string[]): SelectOption[] =>
  labels.map((label) => ({
    value: label.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    label,
  }));

const sizes = options('Small', 'Medium', 'Large');
const delivery = options('Standard', 'Express', 'Pickup');
const localeGroups = [
  {
    label: 'Europe',
    options: [
      { value: 'pt', label: 'Português' },
      { value: 'es', label: 'Español' },
    ],
  },
  {
    label: 'Asia',
    options: [
      { value: 'ja', label: '日本語' },
      { value: 'ko', label: '한국어' },
    ],
  },
];

type SelectScenarioProps = SelectProps & { label: string };
interface SelectScenario {
  props: SelectScenarioProps;
  mode?: FormScenarioMode;
}
const scenario = (
  props: SelectScenarioProps,
  mode?: FormScenarioMode,
): SelectScenario => ({ props, mode });

export const selectScenarios = {
  Default: scenario({ label: 'Size', options: sizes }),
  DefaultSelection: scenario({
    label: 'Size',
    options: sizes,
    defaultValue: 'medium',
  }),
  WithPlaceholder: scenario({
    label: 'Size',
    options: sizes,
    placeholder: 'Choose a size',
  }),
  PlaceholderWithSelection: scenario({
    label: 'Size',
    options: sizes,
    placeholder: 'Choose a size',
    defaultValue: 'large',
  }),
  Required: scenario({
    label: 'Shipping method',
    options: delivery,
    placeholder: 'Choose a method',
    required: true,
  }),
  RequiredSelected: scenario({
    label: 'Shipping method',
    options: delivery,
    required: true,
    defaultValue: 'express',
  }),
  Disabled: scenario({
    label: 'Shipping method',
    options: delivery,
    disabled: true,
    placeholder: 'Managed by your organization',
  }),
  DisabledSelected: scenario({
    label: 'Shipping method',
    options: delivery,
    disabled: true,
    defaultValue: 'pickup',
  }),
  Small: scenario({
    label: 'Density',
    options: options('Compact', 'Comfortable', 'Spacious'),
    size: 'small',
  }),
  Medium: scenario({
    label: 'Density',
    options: options('Compact', 'Comfortable', 'Spacious'),
    size: 'medium',
  }),
  Large: scenario({
    label: 'Density',
    options: options('Compact', 'Comfortable', 'Spacious'),
    size: 'large',
  }),
  Inverted: scenario({ label: 'Delivery', options: delivery, inverted: true }),
  InvertedPlaceholder: scenario({
    label: 'Delivery',
    options: delivery,
    placeholder: 'Choose one',
    inverted: true,
  }),
  InvertedDisabled: scenario({
    label: 'Delivery',
    options: delivery,
    disabled: true,
    defaultValue: 'express',
    inverted: true,
  }),
  InvertedLarge: scenario({
    label: 'Delivery',
    options: delivery,
    size: 'large',
    defaultValue: 'pickup',
    inverted: true,
  }),
  WithDescription: scenario({
    label: 'Billing address',
    options: options('Untitled address', 'Home', 'Office'),
    description: 'Use the address associated with your payment method.',
  }),
  WithLongDescription: scenario({
    label: 'Time zone',
    options: options('UTC', 'Europe/Lisbon', 'America/New York'),
    description:
      'This determines how timestamps are shown on reports, exports, and scheduled notifications throughout the workspace.',
  }),
  WithError: scenario({
    label: 'Delivery',
    options: delivery,
    placeholder: 'Select a method',
    error: 'Select a delivery method before continuing.',
    required: true,
  }),
  InvertedWithError: scenario({
    label: 'Delivery',
    options: delivery,
    placeholder: 'Select a method',
    error: 'Select a delivery method before continuing.',
    required: true,
    inverted: true,
  }),
  DescriptionAndError: scenario({
    label: 'Region',
    options: options('EU West', 'US East'),
    placeholder: 'Select a region',
    description: 'Choose where your data is stored.',
    error: 'Choose a region to continue.',
    required: true,
  }),
  GroupedOptions: scenario({
    label: 'Language',
    options: localeGroups,
    placeholder: 'Choose a language',
  }),
  GroupedSelection: scenario({
    label: 'Language',
    options: localeGroups,
    defaultValue: 'ja',
  }),
  DisabledOption: scenario({
    label: 'Size',
    options: [sizes[0], { ...sizes[1], disabled: true }, sizes[2]],
  }),
  FirstOptionDisabled: scenario({
    label: 'Size',
    options: [{ ...sizes[0], disabled: true }, sizes[1], sizes[2]],
  }),
  DisabledGroup: scenario({
    label: 'Language',
    options: [{ ...localeGroups[0], disabled: true }, localeGroups[1]],
  }),
  GroupWithDisabledOption: scenario({
    label: 'Language',
    options: [
      localeGroups[0],
      {
        ...localeGroups[1],
        options: [
          { ...localeGroups[1].options[0], disabled: true },
          localeGroups[1].options[1],
        ],
      },
    ],
    defaultValue: 'ko',
  }),
  MixedOptionsAndGroups: scenario({
    label: 'Language',
    options: [{ value: 'en', label: 'English' }, ...localeGroups],
    defaultValue: 'en',
  }),
  EmptyOptions: scenario({
    label: 'Delivery windows',
    options: [],
    placeholder: 'No windows available',
    disabled: true,
  }),
  SingleOption: scenario({
    label: 'Currency',
    options: [{ value: 'eur', label: 'Euro (EUR)' }],
  }),
  LongOptionLabels: scenario({
    label: 'Document visibility',
    options: options(
      'Anyone with an authenticated workspace account',
      'Only members explicitly invited to this document',
    ),
  }),
  ManyOptions: scenario({
    label: 'Month',
    options: options(
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ),
    defaultValue: 'november',
  }),
  UnicodeOptions: scenario({
    label: 'Office location',
    options: [
      { value: 'lis', label: 'Lisboa, 🇵🇹' },
      { value: 'sao', label: 'São Paulo, 🇧🇷' },
      { value: 'tyo', label: '東京, 🇯🇵' },
    ],
    defaultValue: 'sao',
  }),
  RightToLeftLabels: scenario({
    label: 'اللغة',
    options: [
      { value: 'ar', label: 'العربية' },
      { value: 'en', label: 'الإنجليزية' },
    ],
    defaultValue: 'ar',
    dir: 'rtl',
  }),
  ProductSort: scenario({
    label: 'Sort by',
    options: options(
      'Featured',
      'Price: low to high',
      'Price: high to low',
      'Newest',
    ),
    defaultValue: 'newest',
  }),
  ExportFormat: scenario({
    label: 'Export format',
    description: 'CSV is compatible with most spreadsheet apps.',
    options: options('CSV', 'JSON', 'PDF'),
  }),
  NewsletterFrequency: scenario({
    label: 'Newsletter frequency',
    options: options('Weekly', 'Monthly', 'Product launches only', 'Never'),
    defaultValue: 'monthly',
  }),
  BillingCurrency: scenario({
    label: 'Billing currency',
    options: [
      { value: 'eur', label: '€ EUR' },
      { value: 'gbp', label: '£ GBP' },
      { value: 'usd', label: '$ USD' },
    ],
    defaultValue: 'gbp',
  }),
  ProjectRole: scenario({
    label: 'Invite as',
    options: [
      { value: 'viewer', label: 'Viewer' },
      { value: 'editor', label: 'Editor' },
      { value: 'owner', label: 'Owner (unavailable)', disabled: true },
    ],
    defaultValue: 'editor',
  }),
  ExplicitId: scenario({
    label: 'Country',
    id: 'shipping-country',
    options: options('Portugal', 'Spain'),
    placeholder: 'Choose a country',
  }),
  ControlledSelection: scenario(
    { label: 'Size', options: sizes, value: 'medium' },
    'controlled',
  ),
  ControlledPlaceholder: scenario(
    { label: 'Size', options: sizes, placeholder: 'Choose a size', value: '' },
    'controlled',
  ),
  ControlledDisabled: scenario(
    {
      label: 'Shipping method',
      options: delivery,
      value: 'pickup',
      disabled: true,
    },
    'controlled',
  ),
  KeyboardNavigation: scenario({
    label: 'Choose a size with the keyboard',
    options: sizes,
    defaultValue: 'small',
  }),
  KeyboardSkipsDisabled: scenario({
    label: 'Choose an available size',
    options: [sizes[0], { ...sizes[1], disabled: true }, { ...sizes[2], label: 'Maxi' }],
    defaultValue: 'small',
  }),
  FormSubmission: scenario(
    {
      label: 'Shipping method',
      options: delivery,
      name: 'shipping',
      defaultValue: 'standard',
    },
    'form',
  ),
  FormRequiredValidation: scenario(
    {
      label: 'Preferred contact',
      options: options('Email', 'Phone'),
      name: 'contact',
      placeholder: 'Choose one',
      required: true,
    },
    'form',
  ),
  FormReset: scenario(
    {
      label: 'Shipping method',
      options: delivery,
      name: 'shipping',
      defaultValue: 'pickup',
    },
    'form',
  ),
  FormDisabledExclusion: scenario(
    {
      label: 'Shipping method',
      options: delivery,
      name: 'shipping',
      defaultValue: 'standard',
      disabled: true,
    },
    'form',
  ),
  FormGroupedSelection: scenario(
    {
      label: 'Language',
      options: localeGroups,
      name: 'language',
      defaultValue: 'pt',
    },
    'form',
  ),
  FormSpecialValue: scenario(
    {
      label: 'International delivery',
      options: [
        { value: 'PT-LIS:express', label: 'Lisbon express' },
        { value: 'PT-OPO:standard', label: 'Porto standard' },
      ],
      name: 'delivery-method',
      defaultValue: 'PT-LIS:express',
    },
    'form',
  ),
};
