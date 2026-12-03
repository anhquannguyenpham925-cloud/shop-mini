export type Product = {
  id: number
  name: string
  price: number
  image: string
  category: string
  stock: number
  description?: string
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Áo thun basic',
    price: 150000,
    image: '/images/ao-thun.jpg',
    category: 'Thời trang',
    stock: 12,
  },
  {
    id: 2,
    name: 'Quần jean slim',
    price: 420000,
    image: '/images/quan-jean.jpg',
    category: 'Thời trang',
    stock: 5,
  },
  {
    id: 3,
    name: 'Tai nghe Bluetooth',
    price: 690000,
    image: '/images/tai-nghe.jpg',
    category: 'Điện tử',
    stock: 0,
  },
  {
    id: 4,
    name: 'Bình giữ nhiệt 500ml',
    price: 185000,
    image: '/images/binh-nuoc.jpg',
    category: 'Gia dụng',
    stock: 20,
  },
  {
    id: 5,
    name: 'Balo laptop 15 inch',
    price: 550000,
    image: '/images/balo.jpg',
    category: 'Phụ kiện',
    stock: 8,
  },
  {
    id: 6,
    name: 'Chuột không dây',
    price: 245000,
    image: '/images/chuot.jpg',
    category: 'Điện tử',
    stock: 15,
  },
  {
    id: 7,
    name: 'Túi đeo chéo',
    price: 320000,
    image: '/images/tui-deo-cheo.png',
    category: 'Phụ kiện',
    stock: 10,
    description: 'Túi đeo chéo nhỏ gọn, dây đeo điều chỉnh được, phong cách thời trang cho đi chơi.',
  },
  {
    id: 8,
    name: 'Giày đi bộ',
    price: 480000,
    image: '/images/giay-di-bo.jpg',
    category: 'Thời trang',
    stock: 14,
    description: 'Giày đi bộ nhẹ, đế êm, thoáng khí và hỗ trợ bàn chân khi vận động lâu.',
  },
]
