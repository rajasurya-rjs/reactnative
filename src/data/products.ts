// TEMPORARY (Assignment 9 checkpoint): still local; categoryId values match the
// Supabase category ids (4-8). Replaced by live Supabase products in Assignment 10.
export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 'prod-101',
    categoryId: '4',
    name: 'Spiral Grid Lecture Notebook',
    price: 149,
    quantity: '200 pages · A4',
    image: 'https://images.unsplash.com/photo-1559223669-e0065fa7f142?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-102',
    categoryId: '4',
    name: 'Gel Ink Exam Pen Pack',
    price: 85,
    quantity: 'Pack of 5 · 0.5mm',
    image: 'https://images.unsplash.com/photo-1511871893393-82e9c16b81e3?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-103',
    categoryId: '4',
    name: 'Sticky Index Tabs & Highlighters',
    price: 120,
    quantity: '6 pastel markers',
    image: 'https://images.unsplash.com/photo-1676282824852-4c4d70f76cfe?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-201',
    categoryId: '5',
    name: 'Roasted Cold Brew & Oat Cookies',
    price: 95,
    quantity: '250ml + 4 cookies',
    image: 'https://plus.unsplash.com/premium_photo-1677607237201-64668c2266ab?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-202',
    categoryId: '5',
    name: 'Choco Chip Late-Night Biscuits',
    price: 60,
    quantity: '150g family pack',
    image: 'https://plus.unsplash.com/premium_photo-1677607237294-b041e4b57391?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-203',
    categoryId: '5',
    name: 'Campus Study Break Coffee Tray',
    price: 110,
    quantity: '2 cups + crackers',
    image: 'https://plus.unsplash.com/premium_photo-1671379526961-1aebb82b317b?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-301',
    categoryId: '6',
    name: 'LED Clip-On Desk Study Lamp',
    price: 549,
    quantity: 'USB-C · 3 brightness',
    image: 'https://images.unsplash.com/photo-1755055592228-be6054d64b21?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-302',
    categoryId: '6',
    name: 'Foldable Aluminum Laptop Stand',
    price: 699,
    quantity: '6 angle levels',
    image: 'https://plus.unsplash.com/premium_photo-1683736986821-e4662912a70d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-303',
    categoryId: '6',
    name: 'Acoustic Over-Ear Study Headphones',
    price: 1299,
    quantity: '30hr battery · Wired/BT',
    image: 'https://plus.unsplash.com/premium_photo-1678099940967-73fe30680949?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-401',
    categoryId: '7',
    name: 'Insulated Matte Sipper Bottle',
    price: 449,
    quantity: '750ml · Stainless',
    image: 'https://plus.unsplash.com/premium_photo-1664527305901-db3d4e724d15?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-402',
    categoryId: '7',
    name: 'Thermo Vacuum Lecture Flask',
    price: 599,
    quantity: '1000ml · 24hr cold',
    image: 'https://plus.unsplash.com/premium_photo-1705969351341-f34f843d7a32?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-501',
    categoryId: '8',
    name: 'Cozy Fleece Dorm Throw & Mug Set',
    price: 649,
    quantity: '150x200cm + 320ml',
    image: 'https://images.unsplash.com/photo-1786732205815-0b36ae3d0709?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-502',
    categoryId: '8',
    name: 'Modular Hostel Desk Organizer',
    price: 379,
    quantity: '4 compartments',
    image: 'https://plus.unsplash.com/premium_photo-1683309565422-77818a287060?auto=format&fit=crop&w=600&q=80',
  },
];
