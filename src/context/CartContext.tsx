import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { CartItem } from '../utils/cart'
import { CartContext } from './cart-context'
import type { CartContextValue } from './cart-context'
import {
  addToCart,
  calcTotal,
  countItems,
  removeFromCart,
  updateQuantity,
} from '../utils/cart'

const STORAGE_KEY = 'shopmini-cart'

function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== 'object' || value === null || !('product' in value) || !('quantity' in value)) {
    return false
  }

  const { product, quantity } = value
  return (
    typeof product === 'object' &&
    product !== null &&
    'id' in product &&
    typeof product.id === 'number' &&
    'name' in product &&
    typeof product.name === 'string' &&
    'price' in product &&
    typeof product.price === 'number' &&
    'image' in product &&
    typeof product.image === 'string' &&
    'category' in product &&
    typeof product.category === 'string' &&
    'stock' in product &&
    typeof product.stock === 'number' &&
    typeof quantity === 'number' &&
    Number.isInteger(quantity) &&
    quantity > 0
  )
}

function loadCart(): CartItem[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return []

    const parsed: unknown = JSON.parse(saved)
    if (!Array.isArray(parsed) || !parsed.every(isCartItem)) {
      console.error('Dữ liệu giỏ hàng trong localStorage không hợp lệ.')
      return []
    }

    return parsed
  } catch (error) {
    console.error('Không thể tải giỏ hàng từ localStorage.', error)
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCart)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch (error) {
      console.error('Không thể lưu giỏ hàng vào localStorage.', error)
    }
  }, [items])

  const value: CartContextValue = {
    items,
    count: countItems(items),
    total: calcTotal(items),
    add: (product, quantity = 1) =>
      setItems((previous) => addToCart(previous, product, quantity)),
    changeQuantity: (productId, quantity) =>
      setItems((previous) => updateQuantity(previous, productId, quantity)),
    remove: (productId) =>
      setItems((previous) => removeFromCart(previous, productId)),
    clear: () => setItems([]),
  }

  return <CartContext value={value}>{children}</CartContext>
}
