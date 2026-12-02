import type { CartItem } from '../utils/cart'
import { calcTotal } from '../utils/cart'
import { formatPrice } from '../utils/format'

type CartPanelProps = {
  items: CartItem[]
  onChangeQuantity: (productId: number, quantity: number) => void
  onRemove: (productId: number) => void
  onClose: () => void
}

export default function CartPanel({
  items,
  onChangeQuantity,
  onRemove,
  onClose,
}: CartPanelProps) {
  return (
    <aside className="cart-panel" aria-label="Giỏ hàng">
      <div className="cart-head">
        <h2>Giỏ hàng</h2>
        <button
          className="icon-btn"
          type="button"
          onClick={onClose}
          aria-label="Đóng giỏ hàng"
        >
          ✕
        </button>
      </div>

      {items.length === 0 ? (
        <p className="empty">Giỏ hàng đang trống.</p>
      ) : (
        <ul className="cart-list">
          {items.map(({ product, quantity }) => (
            <li key={product.id} className="cart-item">
              <div className="cart-product">
                <strong>{product.name}</strong>
                <p>{formatPrice(product.price)}</p>
              </div>
              <div className="qty" aria-label={`Số lượng ${product.name}`}>
                <button
                  type="button"
                  aria-label={`Giảm ${product.name}`}
                  onClick={() =>
                    onChangeQuantity(product.id, quantity - 1)
                  }
                >
                  −
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  aria-label={`Tăng ${product.name}`}
                  onClick={() =>
                    onChangeQuantity(product.id, quantity + 1)
                  }
                  disabled={quantity >= product.stock}
                >
                  +
                </button>
              </div>
              <button
                className="link-btn"
                type="button"
                onClick={() => onRemove(product.id)}
              >
                Xóa
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="cart-total">
        <span>Tổng cộng</span>
        <strong>{formatPrice(calcTotal(items))}</strong>
      </div>
    </aside>
  )
}
