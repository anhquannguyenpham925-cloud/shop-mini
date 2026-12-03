import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import ProductList from '../components/ProductList'
import type { Product } from '../data/products'
import { useCart } from '../hooks/useCart'
import { getProducts } from '../services/productService'
import { formatPrice } from '../utils/format'

export default function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { add } = useCart()
  const [result, setResult] = useState<{
    id: string | undefined
    products: Product[]
    error: string
  }>({ id: undefined, products: [], error: '' })
  const [quantityState, setQuantityState] = useState({ id, quantity: 1 })
  const quantity = quantityState.id === id ? quantityState.quantity : 1

  useEffect(() => {
    let active = true

    getProducts()
      .then((data) => {
        if (active) setResult({ id, products: data, error: '' })
      })
      .catch((requestError: Error) => {
        if (active) setResult({ id, products: [], error: requestError.message })
      })

    return () => {
      active = false
    }
  }, [id])

  if (result.id !== id) return <p className="container status">Đang tải...</p>
  if (result.error) return <p className="container status error">{result.error}</p>

  const product = result.products.find((item) => item.id === Number(id))
  if (!product) {
    return (
      <div className="container status">
        <p>Không tìm thấy sản phẩm.</p>
        <Link to="/">← Về trang chủ</Link>
      </div>
    )
  }

  const similarProducts = result.products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3)

  const handleBuy = () => {
    add(product, quantity)
    navigate('/cart')
  }

  return (
    <>
      <div className="container detail">
        <img src={product.image} alt={product.name} />
        <div className="detail-info">
          <span className="product-category">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="product-price detail-price">{formatPrice(product.price)}</p>
          <p>{product.description}</p>
          <p>Còn lại: {product.stock} sản phẩm</p>
          {product.stock > 0 ? (
            <div className="detail-actions">
              <input
                type="number"
                min={1}
                max={product.stock}
                step={1}
                value={quantity}
                onChange={(event) => {
                  const nextQuantity = Number(event.target.value)
                  if (Number.isFinite(nextQuantity)) {
                    setQuantityState({
                      id,
                      quantity: Math.min(
                        product.stock,
                        Math.max(1, Math.floor(nextQuantity)),
                      ),
                    })
                  }
                }}
                aria-label="Số lượng"
              />
              <button className="btn" type="button" onClick={handleBuy}>
                Mua ngay
              </button>
            </div>
          ) : (
            <span className="badge-out">Hết hàng</span>
          )}
        </div>
      </div>
      {similarProducts.length > 0 && (
        <div className="container similar-products">
          <h2 className="section-title">Sản phẩm tương tự</h2>
          <p className="category-link">
            Xem thêm danh mục{' '}
            <Link to={`/category/${encodeURIComponent(product.category)}`}>
              {product.category}
            </Link>
          </p>
          <ProductList title="Có thể bạn cũng thích" items={similarProducts} />
        </div>
      )}
      {similarProducts.length === 0 && (
        <p className="container category-link">
          Xem danh mục{' '}
          <Link to={`/category/${encodeURIComponent(product.category)}`}>
            {product.category}
          </Link>
        </p>
      )}
    </>
  )
}
