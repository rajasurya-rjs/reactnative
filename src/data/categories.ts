export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: 'stationery',
    name: 'Stationery & Notes',
    image: 'https://images.unsplash.com/photo-1559223669-e0065fa7f142?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'snacks',
    name: 'Campus Snacks',
    image: 'https://plus.unsplash.com/premium_photo-1677607237201-64668c2266ab?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'study-gear',
    name: 'Study Gear',
    image: 'https://images.unsplash.com/photo-1755055592228-be6054d64b21?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'bottles',
    name: 'Bottles & Flasks',
    image: 'https://plus.unsplash.com/premium_photo-1664527305901-db3d4e724d15?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'room-essentials',
    name: 'Room Essentials',
    image: 'https://plus.unsplash.com/premium_photo-1664302088394-15181999f92e?auto=format&fit=crop&w=600&q=80',
  },
];
