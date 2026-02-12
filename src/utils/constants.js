export const categoryColors = {
  Food: '#48bb78',
  Rent: '#ed8936',
  Travel: '#4299e1',
  EMI: '#9f7aea',
  Recharge: '#ecc94b',
  Shopping: '#f56565',
  Other: '#a0aec0'
};

export const categoryEmojis = {
  Food: '🍲',
  Rent: '🏠',
  Travel: '🚕',
  EMI: '💳',
  Recharge: '📱',
  Shopping: '🛍️',
  Other: '📌'
};

export const months = [
  { value: '01', label: 'January' },
  { value: '02', label: 'February' },
  { value: '03', label: 'March' },
  { value: '04', label: 'April' },
  { value: '05', label: 'May' },
  { value: '06', label: 'June' },
  { value: '07', label: 'July' },
  { value: '08', label: 'August' },
  { value: '09', label: 'September' },
  { value: '10', label: 'October' },
  { value: '11', label: 'November' },
  { value: '12', label: 'December' }
];

export const currentYear = new Date().getFullYear();
export const years = Array.from({ length: 11 }, (_, i) => currentYear - 2 + i);
