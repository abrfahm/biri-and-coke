export const products = [
  // Beverages
  {
    id: 'coke-glass',
    name: 'Classic Coca-Cola (Glass Bottle)',
    category: 'beverages',
    price: 45,
    rating: 4.9,
    reviewsCount: 342,
    description: 'Chilled glass bottle Coca-Cola. Tastes best when freezing cold.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 2h6v2H9V2zm1 4h4v16a2 2 0 0 1-2 2h0a2 2 0 0 1-2-2V6z" /><path d="M10 10h4" /><path d="M10 14h4" /></svg>`
  },
  {
    id: 'coke-zero',
    name: 'Coke Zero (Can)',
    category: 'beverages',
    price: 50,
    rating: 4.7,
    reviewsCount: 198,
    description: 'Zero sugar, maximum chill. For late night coding marathons.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M9 6h6" /><path d="M12 6v12" /></svg>`
  },
  {
    id: 'masala-coke',
    name: 'Spiced Masala Coke',
    category: 'beverages',
    price: 60,
    rating: 4.9,
    reviewsCount: 275,
    description: 'Coca-Cola with a punchy kick of black salt, chaat masala, and fresh lime.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 2h6v2H9V2zm1 4h4v16a2 2 0 0 1-2 2h0a2 2 0 0 1-2-2V6z" /><path d="M12 9a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" /><path d="M12 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" /></svg>`
  },
  {
    id: 'iced-tea',
    name: 'Peach Iced Tea',
    category: 'beverages',
    price: 70,
    rating: 4.6,
    reviewsCount: 112,
    description: 'Chilled, sweet, and bursting with fresh orchard peach flavors.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 8h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2" /><path d="M5 8h12v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8z" /><path d="M9 2l2 6" /></svg>`
  },

  // Smokes
  {
    id: 'biri-tendu',
    name: 'Traditional Tendu Biri (Pack of 10)',
    category: 'smokes',
    price: 30,
    rating: 4.8,
    reviewsCount: 520,
    description: 'Hand-rolled traditional biris tied with classic red thread. Rich and earthy.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M6 10h12M7 14h10" stroke-linecap="round"/><path d="M18 10v4" /><path d="M14 10v4" /><path d="M10 10v4" /></svg>`
  },
  {
    id: 'clove-smoke',
    name: 'Premium Clove Cigarette',
    category: 'smokes',
    price: 120,
    rating: 4.7,
    reviewsCount: 164,
    description: 'Sweet, spiced cloves blended with premium tobacco. Warm cracking sound.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="10" width="18" height="4" rx="1" /><line x1="16" y1="10" x2="16" y2="14" /><line x1="12" y1="10" x2="12" y2="14" /><line x1="8" y1="10" x2="8" y2="14" /></svg>`
  },
  {
    id: 'menthol-mint',
    name: 'Menthol Fresh Click (Pack)',
    category: 'smokes',
    price: 180,
    rating: 4.5,
    reviewsCount: 89,
    description: 'Cool peppermint blast on demand with a click. Ultimate crisp smoke.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="4" width="14" height="16" rx="2" /><circle cx="12" cy="12" r="3" /><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>`
  },

  // Snacks
  {
    id: 'masala-chips',
    name: 'Spicy Masala Potato Chips',
    category: 'snacks',
    price: 20,
    rating: 4.8,
    reviewsCount: 412,
    description: 'Ridge-cut potato chips loaded with hot red chili and local spices.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L3 7v10l9 5 9-5V7l-9-5z" /><path d="M12 22V12" /><path d="M12 12L3 7" /><path d="M12 12l9-5" /><path d="M7 10.5v3L12 16" /></svg>`
  },
  {
    id: 'cheese-balls',
    name: 'Cheese Ball Volcano Puffs',
    category: 'snacks',
    price: 35,
    rating: 4.7,
    reviewsCount: 228,
    description: 'Extra cheesy, light, and airy balls with a spicy surprise afterburn.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="8" r="3" /><circle cx="16" cy="10" r="4" /><circle cx="10" cy="16" r="3.5" /></svg>`
  },
  {
    id: 'cup-noodles',
    name: 'Instant Spicy Cup Noodles',
    category: 'snacks',
    price: 55,
    rating: 4.9,
    reviewsCount: 683,
    description: 'Just add boiling water. Hot, spicy broth with chewy noodles.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h12l-2 15H8L6 3z" /><path d="M6 8h12" /><path d="M10 8c0 4 4 4 4 0" /><path d="M8 8c0 5 8 5 8 0" /></svg>`
  },
  {
    id: 'peanuts',
    name: 'Salted Crunchy Peanuts',
    category: 'snacks',
    price: 15,
    rating: 4.4,
    reviewsCount: 95,
    description: 'Perfect classic peanuts roasted and lightly salted to keep you chewing.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a4 4 0 0 0-4 4c0 3 2 5 2 7 0 2-2 4-2 7 0 1.7 2.3 3 4 3s4-1.3 4-3c0-3-2-5-2-7 0-2 2-4 2-7a4 4 0 0 0-4-4z" /></svg>`
  },

  // Sweets
  {
    id: 'brownie',
    name: 'Warm Fudgy Lava Brownie',
    category: 'sweets',
    price: 80,
    rating: 4.9,
    reviewsCount: 289,
    description: 'Dense chocolate brownie with a molten fudge core. Microwave for 10s.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M4 10h16" /><path d="M10 4v16" /></svg>`
  },
  {
    id: 'milk-cake',
    name: 'Classic Sweet Milk Cake (2pcs)',
    category: 'sweets',
    price: 60,
    rating: 4.8,
    reviewsCount: 145,
    description: 'Traditional slow-cooked milk fudge. Grainy, sweet, and rich.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></svg>`
  },
  {
    id: 'gummy-bears',
    name: 'Sour Neon Gummy Bears',
    category: 'sweets',
    price: 40,
    rating: 4.5,
    reviewsCount: 78,
    description: 'Tangy, chewy, and coated in sour sugar dust. A burst of flavor.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5c-1 0-2 .8-2 1.8V8a2 2 0 0 0 1.8 2H12a2 2 0 0 0 1.8-2V6.8c0-1-.8-1.8-1.8-1.8z" /><rect x="6" y="10" width="12" height="10" rx="4" /><circle cx="9" cy="13" r="1" /><circle cx="15" cy="13" r="1" /></svg>`
  }
];
