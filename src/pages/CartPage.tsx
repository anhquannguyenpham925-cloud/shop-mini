import { Link } from 'react-router'
import { useCart } from '../hooks/useCart'
import { formatPrice } from '../utils/format'

export default function CartPage() {
  const { items, total, changeQuantity, remove, clear } = useCart()

  if (items.length === 0) {
    return (
      <div className="container status">
        <p>Giỏ hàng đang trống.</p>
        <Link to="/">← Tiếp tục mua sắm</Link>
      </div>
    )
  }

  return (
    <div className="container cart-page">
      <div className="cart-title-row">
        <h2 className="section-title">Giỏ hàng</h2>
        <button className="link-btn" type="button" onClick={clear}>
          Xóa hết
        </button>
      </div>
      <div className="cart-table-wrap">
        <table className="cart-table">
          <thead>
            <tr>
              <th>Sản phẩm</th>
              <th>Đơn giá</th>
              <th>Số lượng</th>
              <th>Thành tiền</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.map(({ product, quantity }) => (
              <tr key={product.id}>
                <td>
                  <Link to={`/products/${product.id}`}>{product.name}</Link>
                </td>
                <td>{formatPrice(product.price)}</td>
                <td>
                  <div className="qty">
                    <button
                      type="button"
                      aria-label={`Giảm ${product.name}`}
                      onClick={() => changeQuantity(product.id, quantity - 1)}
                    >
                      −
                    </button>
                    <span>{quantity}</span>
                    <button
                      type="button"
                      aria-label={`Tăng ${product.name}`}
                      onClick={() => changeQuantity(product.id, quantity + 1)}
                      disabled={quantity >= product.stock}
                    >
                      +
                    </button>
                  </div>
                </td>
                <td>{formatPrice(product.price * quantity)}</td>
                <td>
                  <button
                    className="link-btn"
                    type="button"
                    onClick={() => remove(product.id)}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="cart-summary">
        <span>
          Tổng cộng: <strong>{formatPrice(total)}</strong>
        </span>
        <button className="btn" type="button" disabled>
          Đặt hàng (buổi 7)
        </button>
      </div>
    </div>
  )
}
