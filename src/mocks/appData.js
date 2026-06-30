export const categories = [
  {
    id: 1,
    name: 'Audio',
    description: 'Headphones, speakers, and wireless listening gear.',
    image: 'https://images.unsplash.com/photo-1518441902117-f0a4f6eaa0d9?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    name: 'Wearables',
    description: 'Smart watches and health tracking accessories.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    name: 'Desk Setup',
    description: 'Keyboards, workspace tools, and productivity essentials.',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 4,
    name: 'Cameras',
    description: 'Portable cameras and creators gear.',
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 5,
    name: 'Home Tech',
    description: 'Connected home, lighting, and everyday electronics.',
    image: 'https://images.unsplash.com/photo-1540932239986-30128078f3c1?auto=format&fit=crop&w=900&q=80',
  },
]

export const mockUser = {
  name: 'Maya Chen',
  email: 'maya@example.com',
  phone: '+1 555 0138',
  address: '128 Market Street, San Francisco, CA',
  memberSince: 'March 2025',
}

export const orders = [
  {
    id: 'ORD-1048',
    placedAt: '2026-06-18',
    status: 'In transit',
    total: 289.98,
    products: [1, 3],
    tracking: 'VX-8472-29',
    carrier: 'Velocity Express',
    eta: '2026-06-26',
    timeline: ['Order confirmed', 'Packed', 'Picked up by carrier', 'Out for delivery'],
  },
  {
    id: 'ORD-1039',
    placedAt: '2026-06-05',
    status: 'Delivered',
    total: 159,
    products: [2],
    tracking: 'VX-7351-10',
    carrier: 'Velocity Express',
    eta: '2026-06-08',
    timeline: ['Order confirmed', 'Packed', 'Picked up by carrier', 'Delivered'],
  },
]

export const faqs = [
  {
    question: 'How long does delivery take?',
    answer: 'Most mock orders show a 1-2 day delivery window for in-stock products.',
  },
  {
    question: 'Can I return an item?',
    answer: 'Returns are supported for 30 days when products are unused and in original packaging.',
  },
  {
    question: 'Is checkout connected to a backend?',
    answer: 'Checkout is mocked in this frontend and structured so it can be connected to an API later.',
  },
]
