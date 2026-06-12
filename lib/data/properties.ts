export interface Property {
  id: string;
  name: string;
  location: string;
  neighborhood: string;
  city: string;
  size: string;
  beds: string;
  price: string;
  priceNum: number;
  solarKw: string;
  tag: string;
  imageKey: string;
  featured?: boolean;
}

export const properties: Property[] = [
  {
    id: '1',
    name: 'The Willow',
    location: 'Baner, Pune',
    neighborhood: 'Baner',
    city: 'Pune',
    size: '650 sq.ft',
    beds: 'Studio',
    price: '₹48L',
    priceNum: 4800000,
    solarKw: '4.2 kW',
    tag: 'Solar Certified',
    imageKey: 'series-01',
    featured: true,
  },
  {
    id: '2',
    name: 'The Cedar',
    location: 'Wakad, Pune',
    neighborhood: 'Wakad',
    city: 'Pune',
    size: '720 sq.ft',
    beds: '1 BHK',
    price: '₹55L',
    priceNum: 5500000,
    solarKw: '5.0 kW',
    tag: 'Most Popular',
    imageKey: 'series-02',
    featured: true,
  },
  {
    id: '3',
    name: 'The Birch',
    location: 'Hinjewadi, Pune',
    neighborhood: 'Hinjewadi',
    city: 'Pune',
    size: '580 sq.ft',
    beds: 'Studio',
    price: '₹42L',
    priceNum: 4200000,
    solarKw: '3.8 kW',
    tag: 'Best Value',
    imageKey: 'series-03',
    featured: true,
  },
  {
    id: '4',
    name: 'The Maple',
    location: 'Kothrud, Pune',
    neighborhood: 'Kothrud',
    city: 'Pune',
    size: '800 sq.ft',
    beds: '1 BHK',
    price: '₹62L',
    priceNum: 6200000,
    solarKw: '5.5 kW',
    tag: 'Featured',
    imageKey: 'highlight-exterior',
  },
  {
    id: '5',
    name: 'The Oak',
    location: 'Aundh, Pune',
    neighborhood: 'Aundh',
    city: 'Pune',
    size: '680 sq.ft',
    beds: '1 BHK',
    price: '₹58L',
    priceNum: 5800000,
    solarKw: '4.8 kW',
    tag: 'New Listing',
    imageKey: 'intro-interior',
  },
  {
    id: '6',
    name: 'The Ash',
    location: 'Viman Nagar, Pune',
    neighborhood: 'Viman Nagar',
    city: 'Pune',
    size: '540 sq.ft',
    beds: 'Studio',
    price: '₹39L',
    priceNum: 3900000,
    solarKw: '3.5 kW',
    tag: 'Best Value',
    imageKey: 'cta-bg',
  },
];

export const featuredProperties = properties.filter((p) => p.featured);
