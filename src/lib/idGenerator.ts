const COUNTERS: Record<string, number> = {};

export function nextId(prefix: string): string {
  const key = `${prefix}_counter`;
  COUNTERS[key] = (COUNTERS[key] ?? 0) + 1;
  const num = String(COUNTERS[key]).padStart(3, '0');
  return `${prefix}-${num}`;
}

// Preset IDs for demo data
export const DEMO_IDS = {
  customers: ['CUS-001', 'CUS-002', 'CUS-003'],
  properties: ['PRP-001', 'PRP-002'],
  vendors: ['VND-001', 'VND-002'],
  leases: ['LSE-001', 'LSE-002'],
  rentals: ['RNT-001', 'RNT-002'],
  maintenance: ['MNT-001', 'MNT-002'],
};
