import { useState } from 'react'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import ProductList from './components/ProductList'
import CartPanel from './components/CartPanel'
import Footer from './components/Footer'
import { products } from './data/products'
import type { Product } from './data/products'
import { filterProducts, getCategories } from './utils/product'
import type { SortOrder } from './utils/product'
import {
  addToCart,
  countItems,
  removeFromCart,
  updateQuantity,
} from './utils/cart'
import type { CartItem } from './utils/cart'
import './App.css'

function App() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [keyword, setKeyword] = useState('')
  const [category, setCategory] = useState('')
  const [sort, setSort] = useState<SortOrder | ''>('')
  const [showCart, setShowCart] = useState(false)

  const visibleProducts = filterProducts(products, {
    keyword,
    category: category || undefined,
    sort: sort || undefined,
  })

  const handleAdd = (product: Product) => {
    setCart((previousCart) => addToCart(previousCart, product))
    setShowCart(true)
  }

  const handleChangeQuantity = (productId: number, quantity: number) => {
    setCart((previousCart) => updateQuantity(previousCart, productId, quantity))
  }

  const handleRemove = (productId: number) => {
    setCart((previousCart) => removeFromCart(previousCart, productId))
  }

  return (
    <>
      <Header
        cartCount={countItems(cart)}
        onCartClick={() => setShowCart((isOpen) => !isOpen)}
      />
      <main>
        <SearchBar
          keyword={keyword}
          category={category}
          sort={sort}
          categories={getCategories(products)}
          onKeywordChange={setKeyword}
          onCategoryChange={setCategory}
          onSortChange={setSort}
        />
        <ProductList
          title="Sản phẩm"
          items={visibleProducts}
          onAdd={handleAdd}
        />
      </main>
      {showCart && (
        <CartPanel
          items={cart}
          onChangeQuantity={handleChangeQuantity}
          onRemove={handleRemove}
          onClose={() => setShowCart(false)}
        />
      )}
      <Footer />
    </>
  )
}

export default App
