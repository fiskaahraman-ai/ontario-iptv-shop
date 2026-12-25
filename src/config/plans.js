export const plans = [
  { id: 'p3', months: 3, weeks: 13, prices: [49, 85, 119], name: 'Three-month run', note: 'Covers the back half of a hockey season.', featured: false },
  { id: 'p6', months: 6, weeks: 26, prices: [75, 129, 179], name: 'Half-year plan', note: 'A full Jays summer with room to spare.', featured: false },
  { id: 'p12', months: 12, weeks: 52, prices: [109, 189, 265], name: 'Twelve-month plan', note: 'Every Ontario season, paid once.', featured: true },
];
export const perWeek = (price, weeks) => (price / weeks).toFixed(2);
