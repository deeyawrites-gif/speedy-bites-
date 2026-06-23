import { MenuItem, Review, GalleryItem } from '../types';

export const menuItems: MenuItem[] = [
  // --- Veg Momos ---
  {
    id: 'vm1',
    name: 'Veg Steam Momos',
    price: 50,
    description: 'Thin wrapper stuffed with freshly minced garden vegetables and spices, steamed to perfection. Served with spicy tomato-garlic chutney and creamy mayo.',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
    category: 'veg-momos',
    countInfo: '6 pcs',
    popular: true
  },
  {
    id: 'vm2',
    name: 'Veg Fry Momos',
    price: 50,
    description: 'Crispy, golden-fried dumplings stuffed with mixed veggies. Incredible crunch paired with spicy Schezwan sauce.',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1625220194771-7ebedd0b4a2b?auto=format&fit=crop&w=600&q=80',
    category: 'veg-momos',
    countInfo: '6 pcs'
  },
  {
    id: 'vm3',
    name: 'Veg Chilli Garlic Momos',
    price: 60,
    description: 'Fried momos tossed in a rich, sizzling chilli garlic wok sauce with spring onions, bell peppers, and local spices.',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80',
    category: 'veg-momos',
    countInfo: '6 pcs',
    popular: true
  },

  // --- Chicken Momos with Schezwan ---
  {
    id: 'cm1',
    name: 'Chicken Steam Momos',
    price: 60,
    description: 'Juicy minced chicken infused with onion, garlic, and fresh herbs, wrapped in delicate dough. Served with fiery Schezwan dip.',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
    category: 'chicken-momos',
    countInfo: '6 pcs',
    popular: true
  },
  {
    id: 'cm2',
    name: 'Chicken Fry Momos',
    price: 70,
    description: 'Golden-fried chicken momos featuring a super crispy outer layer and highly flavorful, steaming tender meat inside.',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1625220194771-7ebedd0b4a2b?auto=format&fit=crop&w=600&q=80',
    category: 'chicken-momos',
    countInfo: '6 pcs'
  },
  {
    id: 'cm3',
    name: 'Chicken Chilli Garlic Momos',
    price: 80,
    description: 'Crispy fried chicken momos glazed in a fiery, hot wok-tossed garlic-chilli sauce. Perfect balance of heat and savory flavor.',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80',
    category: 'chicken-momos',
    countInfo: '6 pcs',
    popular: true
  },

  // --- Chicken Starters ---
  {
    id: 'cs1',
    name: 'Chicken Wings Schezwan',
    price: 120,
    description: 'Plump, crispy chicken wings drenched in our signature bold, hot, and sweet Schezwan wok sauce.',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80',
    category: 'chicken-starters',
    popular: true
  },
  {
    id: 'cs2',
    name: 'Chicken Fry Lollipop',
    price: 110,
    description: 'Crisp and crunchy chicken lollipops seasoned with classic secret spices and fried to a deep golden finish.',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=600&q=80',
    category: 'chicken-starters'
  },
  {
    id: 'cs3',
    name: 'Chicken Lollipop Schezwan',
    price: 120,
    description: 'Succulent chicken lollipops tossed in a fiery hot Schezwan glaze. Lip-smackingly delicious!',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=600&q=80',
    category: 'chicken-starters',
    popular: true
  },
  {
    id: 'cs4',
    name: 'Chilli Chicken',
    price: 130,
    description: 'A classic Indo-Chinese favorite! Batter-fried chicken chunks tossed with crispy capsicum, onion, green chillies, and rich soy-chilli gravy.',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=600&q=80',
    category: 'chicken-starters'
  },
  {
    id: 'cs5',
    name: 'Garlic Chilli Chicken',
    price: 130,
    description: 'Tender chicken pieces sautéed in an aromatic dry wok sauce packed with roasted garlic, fresh ginger, and green chillies.',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1598511725833-9609f2824ab3?auto=format&fit=crop&w=600&q=80',
    category: 'chicken-starters'
  },

  // --- Veg Starters ---
  {
    id: 'vs1',
    name: 'Chilli Paneer',
    price: 160,
    description: 'Fresh paneer cubes lightly battered and fried, tossed in a savory, semi-dry Chinese sauce with crisp capsicum and onions.',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80',
    category: 'veg-starters',
    popular: true
  },
  {
    id: 'vs2',
    name: 'Chilli Garlic Mushroom',
    price: 90,
    description: 'Fresh bottom mushrooms fried and tossed in an aromatic, fiery chilli garlic glaze with spring onion greens.',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=600&q=80',
    category: 'veg-starters'
  },

  // --- Rolls ---
  {
    id: 'rl1',
    name: 'Veg Spring Roll',
    price: 60,
    description: 'Super thin, crispy wrapper packed with freshly sautéed cabbage, carrots, bell peppers, and glass noodles. Hand-rolled and fried.',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    category: 'rolls'
  },
  {
    id: 'rl2',
    name: 'Chicken Spring Roll',
    price: 90,
    description: 'Crispy spring rolls loaded with high-quality stir-fried shredded chicken, garlic, and freshly sautéed Chinese greens.',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    category: 'rolls',
    popular: true
  }
];

export const reviews: Review[] = [
  {
    id: 'r1',
    name: 'Rohit Sharma',
    rating: 5,
    comment: 'Best momos in Pitampura! The Chicken Steam Momos are incredibly juicy and that Schezwan chutney is absolutely lethal. Ordering regularly now!',
    date: 'June 18, 2026'
  },
  {
    id: 'r2',
    name: 'Preeti Malhotra',
    rating: 5,
    comment: 'Fresh food and quick delivery. Veg Chilli Garlic Momos are exceptionally good and highly addictive. Highly recommend this local gem!',
    date: 'June 21, 2026'
  },
  {
    id: 'r3',
    name: 'Amit Verma',
    rating: 5,
    comment: 'Chicken momos are amazing, especially the Chicken Fry Momos. Chicken lollipop has real crunch. Very affordable price point for Delhi.',
    date: 'June 14, 2026'
  },
  {
    id: 'r4',
    name: 'Divya Gupta',
    rating: 5,
    comment: 'Speedy Bite is our go-to fast food spot in Pitampura! Chilli Paneer is super fresh and the Veg Spring Rolls are light and perfectly crispy.',
    date: 'June 22, 2026'
  }
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Veg Steam Momos',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
    category: 'Steam Momos'
  },
  {
    id: 'g2',
    title: 'Fried Momos',
    image: 'https://images.unsplash.com/photo-1625220194771-7ebedd0b4a2b?auto=format&fit=crop&w=600&q=80',
    category: 'Fried Momos'
  },
  {
    id: 'g3',
    title: 'Chilli Garlic Momos',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80',
    category: 'Chilli Garlic Momos'
  },
  {
    id: 'g4',
    title: 'Chilli Paneer',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80',
    category: 'Chilli Paneer'
  },
  {
    id: 'g5',
    title: 'Chilli Chicken',
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=600&q=80',
    category: 'Chilli Chicken'
  },
  {
    id: 'g6',
    title: 'Crispy Spring Rolls',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    category: 'Spring Rolls'
  }
];
