export const categories = [
  { id: 'phones', name: 'Telefonlar', icon: 'smartphone', count: 156 },
  { id: 'chargers', name: 'Zaryadlovchilar', icon: 'battery-charging', count: 89 },
  { id: 'earphones', name: 'Quloqchinlar', icon: 'headphones', count: 67 },
  { id: 'cases', name: 'Qoplamalar', icon: 'shield', count: 234 },
  { id: 'accessories', name: 'Aksessuarlar', icon: 'cable', count: 145 },
  { id: 'tablets', name: 'Planshetlar', icon: 'tablet', count: 43 },
];

export const brands = [
  'Samsung', 'iPhone', 'Redmi', 'Huawei', 'OnePlus', 'Xiaomi', 'Oppo', 'Vivo'
];

export const products = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    price: 15999000,
    originalPrice: 17999000,
    image: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg',
    category: 'phones',
    brand: 'iPhone',
    rating: 4.9,
    reviews: 2847,
    inStock: true,
    isNew: true,
    isSale: true,
    description: 'Eng yangi iPhone 15 Pro Max titanium korpus bilan',
    specifications: {
      'Ekran': '6.7" Super Retina XDR',
      'Protsessor': 'A17 Pro chip',
      'Xotira': '256GB',
      'Kamera': '48MP asosiy kamera',
      'Batareya': '29 soat video ijro'
    }
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    price: 13499000,
    image: 'https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg',
    category: 'phones',
    brand: 'Samsung',
    rating: 4.8,
    reviews: 1923,
    inStock: true,
    isNew: true,
    description: 'Samsung Galaxy S24 Ultra S Pen bilan',
    specifications: {
      'Ekran': '6.8" Dynamic AMOLED 2X',
      'Protsessor': 'Snapdragon 8 Gen 3',
      'Xotira': '512GB',
      'Kamera': '200MP asosiy kamera',
      'Batareya': '5000mAh'
    }
  },
  {
    id: '3',
    name: 'Redmi Note 13 Pro',
    price: 3299000,
    originalPrice: 3799000,
    image: 'https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg',
    category: 'phones',
    brand: 'Redmi',
    rating: 4.6,
    reviews: 856,
    inStock: true,
    isSale: true,
    description: 'Redmi Note 13 Pro ajoyib kamera va tez zaryadlash',
    specifications: {
      'Ekran': '6.67" AMOLED',
      'Protsessor': 'Snapdragon 7s Gen 2',
      'Xotira': '256GB',
      'Kamera': '200MP asosiy kamera',
      'Batareya': '5100mAh'
    }
  },
  {
    id: '4',
    name: 'AirPods Pro 2-avlod',
    price: 2799000,
    image: 'https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg',
    category: 'earphones',
    brand: 'iPhone',
    rating: 4.7,
    reviews: 1456,
    inStock: true,
    isNew: true,
    description: 'Faol shovqin bekor qilish bilan AirPods Pro',
    specifications: {
      'Batareya': '6 soat (30 soat quti bilan)',
      'Xususiyat': 'Faol shovqin bekor qilish',
      'Ulanish': 'Bluetooth 5.3',
      'Suv bardoshligi': 'IPX4'
    }
  },
  {
    id: '5',
    name: 'Samsung 45W Super Fast Charger',
    price: 299000,
    image: 'https://images.pexels.com/photos/4526414/pexels-photo-4526414.jpeg',
    category: 'chargers',
    brand: 'Samsung',
    rating: 4.5,
    reviews: 634,
    inStock: true,
    description: 'Samsung uchun 45W tez zaryadlovchi',
    specifications: {
      'Quvvat': '45W',
      'Ulanish': 'USB-C',
      'Xavfsizlik': 'Haddan tashqari qizishdan himoya',
      'Mos keladi': 'Samsung Galaxy S seriyasi'
    }
  },
  {
    id: '6',
    name: 'iPhone 15 Silikon Qoplama',
    price: 399000,
    image: 'https://images.pexels.com/photos/4526414/pexels-photo-4526414.jpeg',
    category: 'cases',
    brand: 'iPhone',
    rating: 4.4,
    reviews: 289,
    inStock: true,
    description: 'iPhone 15 uchun yumshoq silikon qoplama',
    specifications: {
      'Material': 'Yuqori sifatli silikon',
      'Himoya': 'Tushishdan himoya',
      'Ranglar': '6 xil rang',
      'Mos keladi': 'iPhone 15 barcha modellari'
    }
  }
];

export const featuredProducts = products.filter(p => p.isNew || p.isSale).slice(0, 4);
export const bestSellers = products.sort((a, b) => b.reviews - a.reviews).slice(0, 6);