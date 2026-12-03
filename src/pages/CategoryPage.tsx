import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import ProductList from '../components/ProductList'
import type { Product } from '../data/products'
import { getProducts } from '../services/productService'

export default function CategoryPage() {
  const { name } = useParams()
  const [result, setResult] = useState<{
    name: string | undefined
    products: Product[]
    error: string
  }>({ name: undefined, products: [], error: '' })

  useEffect(() => {
    let active = true

    getProducts()
      .then((data) => {
        if (active) setResult({ name, products: data, error: '' })
      })
      .catch((requestError: Error) => {
        if (active) setResult({ name, products: [], error: requestError.message })
      })

    return () => {
      active = false
    }
  }, [name])

  if (result.name !== name) {
    return <p className="container status">Đang tải sản phẩm...</p>
  }
  if (result.error) return <p className="container status error">{result.error}</p>

  const categoryProducts = result.products.filter(
    (product) => product.category === name,
  )
  if (categoryProducts.length === 0) {
    return (
      <div className="container status">
        <p>Không tìm thấy danh mục này.</p>
        <Link to="/">← Về trang chủ</Link>
      </div>
    )
  }

  return <ProductList title={`Danh mục: ${name}`} items={categoryProducts} />
}
