import type { Category } from '@/types/category';

// TEMPORARY (Assignment 9 checkpoint): Home now loads categories from Supabase.
// This local copy is only used by the category screen until Assignment 10.
// Its ids are aligned with the ids generated in my Supabase project (4-8),
// so tapping a live category on Home still finds the matching local record.

export const categories: Category[] = [
  {
    id: '4',
    name: 'Stationery & Notes',
    image: 'https://images.unsplash.com/photo-1559223669-e0065fa7f142?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '5',
    name: 'Campus Snacks',
    image: 'https://plus.unsplash.com/premium_photo-1677607237201-64668c2266ab?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '6',
    name: 'Study Gear',
    image: 'https://images.unsplash.com/photo-1755055592228-be6054d64b21?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '7',
    name: 'Bottles & Flasks',
    image: 'https://plus.unsplash.com/premium_photo-1664527305901-db3d4e724d15?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '8',
    name: 'Room Essentials',
    image: 'https://plus.unsplash.com/premium_photo-1664302088394-15181999f92e?auto=format&fit=crop&w=600&q=80',
  },
];
