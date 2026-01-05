
import { Room, Review } from './types';

export const ROOMS: Room[] = [
  {
    id: '1',
    name: 'Executive Royal Suite',
    price: 264054,
    description: 'Our flagship suite offering panoramic views, a private lounge, and king-size luxury.',
    image: 'https://copilot.microsoft.com/th/id/BCO.a4135c50-2668-4dde-9ca0-53f0d4846d13.png',
    amenities: ['King Bed', 'Free WiFi', 'Mini Bar', 'Ocean View', '24/7 Room Service']
  },
  {
    id: '2',
    name: 'Deluxe Gold Room',
    price: 258705,
    description: 'Sophisticated comfort with modern gold accents and premium bedding for a restful stay.',
    image: 'https://copilot.microsoft.com/th/id/BCO.40ee1548-527a-4ebd-b462-ad51337921af.png',
    amenities: ['Queen Bed', 'Free WiFi', 'Smart TV', 'Workspace', 'Breakfast Included']
  },
  {
    id: '3',
    name: 'Premium Terrace Room',
    price: 261500,
    description: 'Features a private balcony overlooking the lush greenery of Abraka.',
    image: 'https://copilot.microsoft.com/th/id/BCO.77748fdd-d2a5-4e3a-9b7b-e293b7361c34.png',
    amenities: ['King Bed', 'Balcony', 'Free WiFi', 'Bathtub', 'Welcome Drink']
  },
  {
    id: '4',
    name: 'Executive Studio',
    price: 259900,
    description: 'Perfect for business travelers seeking a blend of productivity and comfort.',
    image: 'https://copilot.microsoft.com/th/id/BCO.1d200cf6-194b-4e2a-afa1-d2f13659ff65.png',
    amenities: ['Work Desk', 'High-Speed Internet', 'Espresso Machine', 'Luxury Robes']
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Chinedu O.',
    rating: 5,
    comment: 'Exquisite service! The Goldstep experience is truly unmatched in Delta State. The rooms are pristine.',
    date: 'Oct 2023',
    avatar: 'https://picsum.photos/id/64/100/100'
  },
  {
    id: '2',
    author: 'Sarah M.',
    rating: 4,
    comment: 'Beautiful hotel with very polite staff. The food at the restaurant was delicious. Highly recommend the suites.',
    date: 'Nov 2023',
    avatar: 'https://picsum.photos/id/65/100/100'
  },
  {
    id: '3',
    author: 'Emeka A.',
    rating: 4,
    comment: 'Solid 4-star experience. The pool area is very sexy and well-maintained. Great for a weekend getaway.',
    date: 'Dec 2023',
    avatar: 'https://picsum.photos/id/66/100/100'
  }
];
