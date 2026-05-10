export const SERVICE_TYPES = [
  'Plumbing',
  'Electrical',
  'Carpentry',
  'Painting',
  'Cleaning',
  'HVAC',
  'Roofing',
  'Masonry',
  'Pest Control',
  'Landscaping',
];

export const PROPERTY_TYPES = [
  'Apartment',
  'House',
  'Studio',
  'Penthouse',
  'Villa',
  'Townhouse',
  'Commercial',
];

export const PRIORITIES = ['LOW', 'MEDIUM', 'HIGH'] as const;

export const REFUND_POLICIES = [
  'Full Refund',
  'Partial Refund (50%)',
  'Partial Refund (25%)',
  'No Refund',
  'Adjusted for Utilities',
];

export const PHONE_CC_OPTIONS = [
  { code: '+91', country: 'India' },
  { code: '+1', country: 'USA' },
  { code: '+44', country: 'UK' },
  { code: '+61', country: 'Australia' },
];

export const CURRENCY_OPTIONS = ['INR', 'USD', 'GBP', 'AUD'] as const;

export const ID_PROOF_TYPES = [
  'Aadhaar',
  'Passport',
  'Pan Card',
  'Driving License',
  'Voter ID',
];

export const OCCUPANCY_TYPES = ['VACANT', 'OCCUPIED'] as const;

export const PAYMENT_METHODS = [
  'BANK_TRANSFER',
  'CHEQUE',
  'CASH',
  'CARD',
] as const;

export const INVOICE_STATUSES = [
  'DRAFT',
  'SENT',
  'PAID',
  'PARTIAL',
  'OVERDUE',
] as const;

export const MAINTENANCE_STATUSES = ['OPEN', 'IN_PROGRESS', 'CLOSED'] as const;

export const AGREEMENT_STATUSES = ['ACTIVE', 'ENDED', 'CANCELLED'] as const;
