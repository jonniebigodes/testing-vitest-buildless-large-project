import type { RadioOption, RadioProps } from './Radio';
import type { FormScenarioMode } from './FormScenario';

const options = (...labels: string[]): RadioOption[] =>
  labels.map((label) => ({
    value: label.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    label,
  }));

const answers = options('Yes', 'No');
const delivery = options('Standard', 'Express', 'Pickup');
const sizes = options('Small', 'Medium', 'Large');
const plans = [
  {
    value: 'basic',
    label: 'Basic',
    description: 'Includes one workspace and email support.',
  },
  {
    value: 'pro',
    label: 'Pro',
    description: 'Includes shared workspaces and priority support.',
  },
  {
    value: 'team',
    label: 'Team',
    description: 'Adds administrative controls and member roles.',
  },
];

type RadioScenarioProps = RadioProps & { label: string };
interface RadioScenario {
  props: RadioScenarioProps;
  mode?: FormScenarioMode;
}
const scenario = (
  props: RadioScenarioProps,
  mode?: FormScenarioMode,
): RadioScenario => ({ props, mode });

export const radioScenarios = {
  Default: scenario({ label: 'Choose a delivery method', options: delivery }),
  DefaultSelection: scenario({
    label: 'Choose a delivery method',
    options: delivery,
    defaultValue: 'express',
  }),
  Required: scenario({
    label: 'Confirm participation',
    options: answers,
    required: true,
  }),
  RequiredWithSelection: scenario({
    label: 'Confirm participation',
    options: answers,
    required: true,
    defaultValue: 'yes',
  }),
  DisabledGroup: scenario({
    label: 'Shipping method locked',
    options: delivery,
    disabled: true,
  }),
  DisabledGroupSelected: scenario({
    label: 'Shipping method locked',
    options: delivery,
    disabled: true,
    defaultValue: 'standard',
  }),
  DisabledFirstOption: scenario({
    label: 'Pick an available size',
    options: [{ ...sizes[0], disabled: true }, sizes[1], sizes[2]],
  }),
  DisabledMiddleOption: scenario({
    label: 'Pick an available size',
    options: [sizes[0], { ...sizes[1], disabled: true }, sizes[2]],
    defaultValue: 'small',
  }),
  DisabledLastOption: scenario({
    label: 'Pick an available size',
    options: [sizes[0], sizes[1], { ...sizes[2], disabled: true }],
    defaultValue: 'medium',
  }),
  AllOptionsUnavailable: scenario({
    label: 'No slots available',
    options: options('Morning', 'Afternoon', 'Evening').map((option) => ({
      ...option,
      disabled: true,
    })),
  }),
  Horizontal: scenario({
    label: 'Choose a size',
    options: sizes,
    orientation: 'horizontal',
  }),
  HorizontalSelected: scenario({
    label: 'Choose a size',
    options: sizes,
    orientation: 'horizontal',
    defaultValue: 'large',
  }),
  HorizontalWrapping: scenario({
    label: 'Appointment time',
    options: options(
      'Early morning slot',
      'Midday appointment',
      'Late afternoon slot',
      'Evening appointment',
    ),
    orientation: 'horizontal',
  }),
  HorizontalRequired: scenario({
    label: 'Is this a gift?',
    options: answers,
    orientation: 'horizontal',
    required: true,
  }),
  Inverted: scenario({
    label: 'Choose a delivery method',
    options: delivery,
    inverted: true,
  }),
  InvertedSelected: scenario({
    label: 'Choose a delivery method',
    options: delivery,
    inverted: true,
    defaultValue: 'pickup',
  }),
  InvertedHorizontal: scenario({
    label: 'Choose a size',
    options: sizes,
    inverted: true,
    orientation: 'horizontal',
    defaultValue: 'medium',
  }),
  InvertedDisabled: scenario({
    label: 'Theme is managed by your organization',
    options: options('Light', 'Dark', 'System'),
    defaultValue: 'system',
    inverted: true,
    disabled: true,
  }),
  WithDescription: scenario({
    label: 'Delivery method',
    description: 'Delivery estimates appear after you select a method.',
    options: delivery,
  }),
  WithOptionDescriptions: scenario({
    label: 'Choose your plan',
    options: plans,
    defaultValue: 'pro',
  }),
  WithLongDescription: scenario({
    label: 'Choose your plan',
    description:
      'You can change plans later. If you select a team plan, workspace administrators can invite collaborators and configure permissions.',
    options: plans,
  }),
  InvertedWithDescriptions: scenario({
    label: 'Choose your plan',
    description: 'Compare the included features.',
    options: plans,
    inverted: true,
  }),
  WithError: scenario({
    label: 'Choose a delivery method',
    error: 'Select a delivery method to continue.',
    options: delivery,
    required: true,
  }),
  InvertedWithError: scenario({
    label: 'Choose a delivery method',
    error: 'Select a delivery method to continue.',
    options: delivery,
    required: true,
    inverted: true,
  }),
  DescriptionAndError: scenario({
    label: 'Visibility',
    description: 'Choose who can see this workspace.',
    error: 'Visibility is required.',
    options: options('Everyone', 'Organization', 'Only me'),
    required: true,
  }),
  SingleOption: scenario({
    label: 'Supported document format',
    options: options('PDF'),
    defaultValue: 'pdf',
  }),
  SingleDisabledOption: scenario({
    label: 'Payment method',
    options: [{ label: 'Invoice', value: 'invoice', disabled: true }],
  }),
  EmptyOptions: scenario({
    label: 'Available pickup locations',
    description: 'No locations are available for this postcode.',
    options: [],
  }),
  LongOptions: scenario({
    label: 'Data retention policy',
    options: options(
      'Delete export after 30 days',
      'Keep export until the project closes',
      'Retain exports indefinitely for compliance',
    ),
  }),
  ManyOptions: scenario({
    label: 'Preferred appointment day',
    options: options(
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ),
    defaultValue: 'friday',
  }),
  RichLabels: scenario({
    label: 'Workspace identity',
    options: [
      {
        value: 'personal',
        label: (
          <>
            <strong>Personal</strong> workspace
          </>
        ),
      },
      {
        value: 'team',
        label: (
          <>
            <strong>Team</strong> workspace
          </>
        ),
      },
    ],
  }),
  LocalizedLabels: scenario({
    label: 'Idioma de contacto',
    options: [
      { value: 'pt', label: 'Português' },
      { value: 'es', label: 'Español' },
      { value: 'en', label: 'English' },
    ],
    defaultValue: 'pt',
  }),
  RightToLeftLabels: scenario({
    label: 'لغة الواجهة',
    options: [
      { value: 'ar', label: 'العربية' },
      { value: 'en', label: 'الإنجليزية' },
    ],
    defaultValue: 'ar',
  }),
  BillingCycle: scenario({
    label: 'Billing cycle',
    options: options('Monthly', 'Quarterly', 'Annually'),
    defaultValue: 'annually',
    orientation: 'horizontal',
  }),
  ContactPreference: scenario({
    label: 'How can we reach you?',
    description: 'We only use this for your order.',
    options: options('Email', 'Phone', 'Text message'),
  }),
  ProjectVisibility: scenario({
    label: 'Project visibility',
    options: [
      {
        value: 'private',
        label: 'Private',
        description: 'Only project members can view it.',
      },
      {
        value: 'public',
        label: 'Public',
        description: 'Anyone with the link can open it.',
      },
    ],
    defaultValue: 'private',
  }),
  NotificationFrequency: scenario({
    label: 'Notification frequency',
    options: options('Immediately', 'Daily digest', 'Weekly digest', 'Never'),
    defaultValue: 'weekly-digest',
  }),
  ColorScheme: scenario({
    label: 'Color scheme',
    options: options('Light', 'Dark', 'System'),
    defaultValue: 'system',
    orientation: 'horizontal',
    inverted: true,
  }),
  AccountRole: scenario({
    label: 'Account role',
    options: [
      { value: 'viewer', label: 'Viewer', description: 'Can view dashboards.' },
      { value: 'editor', label: 'Editor', description: 'Can update records.' },
      {
        value: 'owner',
        label: 'Owner',
        description: 'Only existing owners can grant this role.',
        disabled: true,
      },
    ],
    defaultValue: 'viewer',
  }),
  ProductCondition: scenario({
    label: 'Product condition',
    options: options('New', 'Refurbished', 'Used'),
    defaultValue: 'refurbished',
  }),
  ControlledSelection: scenario(
    { label: 'Choose a size', options: sizes, value: 'medium' },
    'controlled',
  ),
  ControlledEmpty: scenario(
    { label: 'Do you want a receipt?', options: answers, value: '' },
    'controlled',
  ),
  ControlledLock: scenario(
    {
      label: 'Managed delivery preference',
      options: delivery,
      value: 'pickup',
      disabled: true,
    },
    'controlled',
  ),
  KeyboardNavigation: scenario({
    label: 'Choose a size with arrow keys',
    options: sizes,
    defaultValue: 'small',
  }),
  KeyboardSkipsDisabled: scenario({
    label: 'Choose an available size',
    options: [sizes[0], { ...sizes[1], disabled: true }, sizes[2]],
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
      label: 'Pick a destination',
      options: options('Home', 'Office'),
      name: 'destination',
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
      label: 'Managed shipping method',
      options: delivery,
      name: 'shipping',
      defaultValue: 'standard',
      disabled: true,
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
