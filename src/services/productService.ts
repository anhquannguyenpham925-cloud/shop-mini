import type { Product } from '../data/products'

const DATA_URL = '/data/products.json'

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(DATA_URL)
  if (!response.ok) {
    throw new Error(`Không tải được danh sách sản phẩm (mã lỗi ${response.status})`)
  }

  return response.json() as Promise<Product[]>
}

export async function getProductById(id: number): Promise<Product | undefined> {
  const products = await getProducts()
  return products.find((product) => product.id === id)
}
