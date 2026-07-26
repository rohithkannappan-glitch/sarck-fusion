// Demo copy — replace with real product info, photography, and pricing
// before launch. Image URLs use picsum.photos as neutral placeholders;
// swap in your own farm/product photography for the real site.
// "meat" is flagged with handling/freshness copy since it needs extra
// trust signals; update or remove if it doesn't apply.

export const categories = [
  {
    slug: 'organic-vegetables',
    name: 'Vegetables',
    tagline: 'Grown in living soil, harvested at their peak.',
    price: '₹60 / kg onwards',
    unit: 'kg',
    freshness: 'Harvested within 24–48 hrs of delivery',
    source: 'Sarck Fusion farms, Nilgiris',
    image: 'https://picsum.photos/seed/sarck-veg/900/700',
  },
  {
    slug: 'fresh-fruits',
    name: 'Fruits',
    tagline: 'Hillside orchards, ripened by Nilgiris sun.',
    price: '₹90 / kg onwards',
    unit: 'kg',
    freshness: 'Harvested within 24–48 hrs of delivery',
    source: 'Sarck Fusion orchards, Nilgiris',
    image: 'https://picsum.photos/seed/sarck-fruit/900/700',
  },
  {
    slug: 'spices',
    name: 'Spices',
    tagline: 'Sun-dried and stone-ground, the old way.',
    price: '₹150 / 100g onwards',
    unit: '100g',
    freshness: 'Freshly ground in small batches',
    source: 'Sarck Fusion farms, Nilgiris',
    image: 'https://picsum.photos/seed/sarck-spice/900/700',
  },
  {
    slug: 'coffee',
    name: 'Coffee',
    tagline: 'Shade-grown Arabica from the Nilgiris slopes.',
    price: '₹420 / kg onwards',
    unit: 'kg',
    freshness: 'Roasted to order',
    source: 'Sarck Fusion estate, Nilgiris',
    image: 'https://picsum.photos/seed/sarck-coffee/900/700',
  },
  {
    slug: 'tea',
    name: 'Tea',
    tagline: 'Hand-plucked leaves from high-altitude gardens.',
    price: '₹350 / kg onwards',
    unit: 'kg',
    freshness: 'Packed within a week of plucking',
    source: 'Sarck Fusion gardens, Nilgiris',
    image: 'https://picsum.photos/seed/sarck-tea/900/700',
  },
  {
    slug: 'meat',
    name: 'Meat',
    tagline: 'Locally reared, hygienically processed and chilled.',
    price: '₹350 / kg onwards',
    unit: 'kg',
    freshness: 'Processed on order, cold-chain delivery',
    source: 'Local partner farms, Nilgiris',
    image: 'https://picsum.photos/seed/sarck-meat/900/700',
    handlingNote: 'Handled under hygienic conditions and kept cold from processing to delivery. Please consume within the timeframe noted on the pack.',
  },
  {
    slug: 'exotic-mushrooms',
    name: 'Mushrooms',
    tagline: 'Oyster, shiitake and lion\'s mane, cultivated indoors.',
    price: '₹250 / kg onwards',
    unit: 'kg',
    freshness: 'Harvested within 24 hrs of delivery',
    source: 'Sarck Fusion grow-rooms, Nilgiris',
    image: 'https://picsum.photos/seed/sarck-mushroom/900/700',
  },
  {
    slug: 'medicinal-herbs',
    name: 'Medicinal Herbs',
    tagline: 'Traditional remedies, grown without shortcuts.',
    price: '₹180 / 100g onwards',
    unit: '100g',
    freshness: 'Dried and packed in small batches',
    source: 'Sarck Fusion farms, Nilgiris',
    image: 'https://picsum.photos/seed/sarck-herbs/900/700',
  },
  {
    slug: 'bio-fertilizers',
    name: 'Bio Fertilizers',
    tagline: 'Farm-made compost and microbial blends.',
    price: '₹80 / kg onwards',
    unit: 'kg',
    freshness: 'Made in small batches to order',
    source: 'Sarck Fusion farms, Nilgiris',
    image: 'https://picsum.photos/seed/sarck-biofert/900/700',
  },
]

// Individual product listings shown on the Products page — grouped by
// category, with the specific detail a buyer needs before ordering.
export const products = [
  { slug: 'tomatoes', category: 'organic-vegetables', name: 'Tomatoes', price: '₹60 / kg', quantity: '1 kg pack', freshness: 'Harvested within 24 hrs', source: 'Sarck Fusion farms, Nilgiris', availability: 'In stock', certified: true, image: 'https://picsum.photos/seed/sarck-tomato/700/700' },
  { slug: 'carrots', category: 'organic-vegetables', name: 'Carrots', price: '₹70 / kg', quantity: '1 kg pack', freshness: 'Harvested within 48 hrs', source: 'Sarck Fusion farms, Nilgiris', availability: 'In stock', certified: true, image: 'https://picsum.photos/seed/sarck-carrot/700/700' },
  { slug: 'cabbage', category: 'organic-vegetables', name: 'Cabbage', price: '₹50 / kg', quantity: '1 unit (~1 kg)', freshness: 'Harvested within 48 hrs', source: 'Sarck Fusion farms, Nilgiris', availability: 'Limited stock', certified: true, image: 'https://picsum.photos/seed/sarck-cabbage/700/700' },

  { slug: 'oranges', category: 'fresh-fruits', name: 'Nilgiris Oranges', price: '₹90 / kg', quantity: '1 kg pack', freshness: 'Harvested within 48 hrs', source: 'Sarck Fusion orchards, Nilgiris', availability: 'Seasonal', certified: false, image: 'https://picsum.photos/seed/sarck-orange/700/700' },
  { slug: 'plums', category: 'fresh-fruits', name: 'Hill Plums', price: '₹120 / kg', quantity: '1 kg pack', freshness: 'Harvested within 48 hrs', source: 'Sarck Fusion orchards, Nilgiris', availability: 'Seasonal', certified: false, image: 'https://picsum.photos/seed/sarck-plum/700/700' },

  { slug: 'black-pepper', category: 'spices', name: 'Black Pepper', price: '₹180 / 100g', quantity: '100g pack', freshness: 'Ground on order', source: 'Sarck Fusion farms, Nilgiris', availability: 'In stock', certified: true, image: 'https://picsum.photos/seed/sarck-pepper/700/700' },
  { slug: 'turmeric', category: 'spices', name: 'Turmeric Powder', price: '₹150 / 100g', quantity: '100g pack', freshness: 'Ground on order', source: 'Sarck Fusion farms, Nilgiris', availability: 'In stock', certified: true, image: 'https://picsum.photos/seed/sarck-turmeric/700/700' },

  { slug: 'arabica-coffee', category: 'coffee', name: 'Shade-Grown Arabica', price: '₹420 / kg', quantity: '250g / 500g / 1kg', freshness: 'Roasted to order', source: 'Sarck Fusion estate, Nilgiris', availability: 'In stock', certified: true, image: 'https://picsum.photos/seed/sarck-arabica/700/700' },

  { slug: 'green-tea', category: 'tea', name: 'High-Altitude Green Tea', price: '₹350 / kg', quantity: '250g / 500g / 1kg', freshness: 'Packed within a week of plucking', source: 'Sarck Fusion gardens, Nilgiris', availability: 'In stock', certified: true, image: 'https://picsum.photos/seed/sarck-greentea/700/700' },

  { slug: 'country-chicken', category: 'meat', name: 'Country Chicken', price: '₹350 / kg', quantity: '1 kg (cleaned)', freshness: 'Processed on order, cold-chain delivery', source: 'Local partner farms, Nilgiris', availability: 'Order 1 day ahead', certified: false, image: 'https://picsum.photos/seed/sarck-chicken/700/700', handlingNote: 'Hygienically processed and kept cold from farm to delivery.' },
  { slug: 'mutton', category: 'meat', name: 'Mutton', price: '₹750 / kg', quantity: '1 kg (cleaned)', freshness: 'Processed on order, cold-chain delivery', source: 'Local partner farms, Nilgiris', availability: 'Order 1 day ahead', certified: false, image: 'https://picsum.photos/seed/sarck-mutton/700/700', handlingNote: 'Hygienically processed and kept cold from farm to delivery.' },

  { slug: 'oyster-mushroom', category: 'exotic-mushrooms', name: 'Oyster Mushroom', price: '₹250 / kg', quantity: '250g pack', freshness: 'Harvested within 24 hrs', source: 'Sarck Fusion grow-rooms, Nilgiris', availability: 'In stock', certified: false, image: 'https://picsum.photos/seed/sarck-oyster/700/700' },
  { slug: 'lions-mane', category: 'exotic-mushrooms', name: "Lion's Mane", price: '₹450 / kg', quantity: '250g pack', freshness: 'Harvested within 24 hrs', source: 'Sarck Fusion grow-rooms, Nilgiris', availability: 'Limited stock', certified: false, image: 'https://picsum.photos/seed/sarck-lionsmane/700/700' },
]

export const testimonials = [
  {
    quote: 'Demo testimonial — replace with a real customer quote once you have one.',
    name: 'Demo Customer',
    role: 'Home Chef, Bangalore',
  },
  {
    quote: 'Demo testimonial — the produce quality and consistency stood out.',
    name: 'Demo Customer',
    role: 'Restaurant Owner, Coimbatore',
  },
  {
    quote: 'Demo testimonial — great to see a Nilgiris brand doing this well.',
    name: 'Demo Customer',
    role: 'Wellness Retailer, Chennai',
  },
]
