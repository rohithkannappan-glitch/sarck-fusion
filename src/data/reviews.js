// Demo reviews — replace with real customer reviews before launch.

export const reviews = [
  {
    name: 'Demo Reviewer',
    rating: 5,
    date: '2026-06-02',
    product: 'Organic Vegetables',
    quote: 'Demo review — replace with a real customer quote once you have one. Consistency and freshness stood out most.',
  },
  {
    name: 'Demo Reviewer',
    rating: 4,
    date: '2026-05-21',
    product: 'Coffee',
    quote: 'Demo review — good balance of body and acidity, arrived well packed.',
  },
  {
    name: 'Demo Reviewer',
    rating: 5,
    date: '2026-05-09',
    product: 'Medicinal Herbs',
    quote: 'Demo review — exactly as described, and the knowledge hub guides were a nice touch.',
  },
  {
    name: 'Demo Reviewer',
    rating: 5,
    date: '2026-04-30',
    product: 'Tea',
    quote: 'Demo review — noticeably fresher than what we buy locally.',
  },
  {
    name: 'Demo Reviewer',
    rating: 4,
    date: '2026-04-14',
    product: 'Bio Fertilizers',
    quote: 'Demo review — worked well on our home garden beds within a season.',
  },
]

export function averageRating() {
  const total = reviews.reduce((sum, r) => sum + r.rating, 0)
  return (total / reviews.length).toFixed(1)
}
