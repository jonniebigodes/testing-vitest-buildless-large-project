import type { CheckboxGroupProps } from './CheckboxGroup';

const groups = {
  Notifications: ["Email", "Push", "Digest"],
  Permissions: ["Read", "Write", "Share"],
  Features: ["Charts", "Reports", "Exports"],
  Interests: ["Design", "Development", "Operations"],
  Delivery: ["Courier", "Collection", "Locker"],
};

function example(group: keyof typeof groups, mode: "empty" | "mixed" | "all" | "horizontal" | "disabled" | "inverted" | "required" | "controlled"): CheckboxGroupProps {
  const options = groups[group].map(label => ({ label, value: label.toLowerCase() }));
  const initial = mode === 'all' ? options.map(option => option.value) :
    mode === 'empty' || mode === 'required' ? undefined : [options[0].value];
  return {
    label: group,
    options,
    selectAllLabel: 'Select all',
    ...(mode === 'controlled' ? { value: initial } : { defaultValue: initial }),
    orientation: mode === 'horizontal' ? 'horizontal' : undefined,
    disabled: mode === 'disabled',
    inverted: mode === 'inverted',
    required: mode === 'required',
  };
}

const base = example('Notifications', 'mixed');

export const checkboxCases = {
  Default: example('Notifications', 'empty'),
  NotificationsMixed: example('Notifications', 'mixed'),
  NotificationsAll: example('Notifications', 'all'),
  NotificationsHorizontal: example('Notifications', 'horizontal'),
  NotificationsDisabled: example('Notifications', 'disabled'),
  NotificationsInverted: example('Notifications', 'inverted'),
  NotificationsRequired: example('Notifications', 'required'),
  NotificationsControlled: example('Notifications', 'controlled'),
  PermissionsEmpty: example('Permissions', 'empty'),
  PermissionsMixed: example('Permissions', 'mixed'),
  PermissionsAll: example('Permissions', 'all'),
  PermissionsHorizontal: example('Permissions', 'horizontal'),
  PermissionsDisabled: example('Permissions', 'disabled'),
  PermissionsInverted: example('Permissions', 'inverted'),
  PermissionsRequired: example('Permissions', 'required'),
  PermissionsControlled: example('Permissions', 'controlled'),
  FeaturesEmpty: example('Features', 'empty'),
  FeaturesMixed: example('Features', 'mixed'),
  FeaturesAll: example('Features', 'all'),
  FeaturesHorizontal: example('Features', 'horizontal'),
  FeaturesDisabled: example('Features', 'disabled'),
  FeaturesInverted: example('Features', 'inverted'),
  FeaturesRequired: example('Features', 'required'),
  FeaturesControlled: example('Features', 'controlled'),
  InterestsEmpty: example('Interests', 'empty'),
  InterestsMixed: example('Interests', 'mixed'),
  InterestsAll: example('Interests', 'all'),
  InterestsHorizontal: example('Interests', 'horizontal'),
  InterestsDisabled: example('Interests', 'disabled'),
  InterestsInverted: example('Interests', 'inverted'),
  InterestsRequired: example('Interests', 'required'),
  InterestsControlled: example('Interests', 'controlled'),
  DeliveryEmpty: example('Delivery', 'empty'),
  DeliveryMixed: example('Delivery', 'mixed'),
  DeliveryAll: example('Delivery', 'all'),
  DeliveryHorizontal: example('Delivery', 'horizontal'),
  DeliveryDisabled: example('Delivery', 'disabled'),
  DeliveryInverted: example('Delivery', 'inverted'),
  DeliveryRequired: example('Delivery', 'required'),
  DeliveryControlled: example('Delivery', 'controlled'),
  KeyboardSelectAll: base,
  ClearAll: example('Notifications', 'all'),
  DisabledOption: { ...base, options: [{ ...base.options[0], disabled: true }, ...base.options.slice(1)] },
  AllOptionsDisabled: { ...base, options: base.options.map(option => ({ ...option, disabled: true })) },
  EmptyOptions: { ...base, options: [] },
  WithoutSelectAll: { ...base, selectAllLabel: undefined, description: 'Choose the channels you want.' },
  ExternalError: { ...base, error: 'Review your notification preferences.' },
  FormRequired: { ...example('Notifications', 'required'), name: 'notifications' },
  FormSubmission: { ...base, name: 'notifications' },
  FormReset: { ...base, name: 'notifications' },
} satisfies Record<string, CheckboxGroupProps>;
