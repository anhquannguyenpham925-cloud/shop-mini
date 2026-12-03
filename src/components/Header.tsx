import { Link, NavLink } from 'react-router'
import { useCart } from '../hooks/useCart'

export default function Header() {
  const { count } = useCart()

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo" aria-label="ShopMini - Trang chủ">
          shop<span>mini</span>
          <span className="logo-dot">.</span>
        </Link>
        <nav className="nav" aria-label="Điều hướng chính">
          <NavLink to="/" end>
            Trang chủ
          </NavLink>
          <NavLink to="/about">Giới thiệu</NavLink>
        </nav>
        <Link to="/cart" className="cart-link" aria-label={`Giỏ hàng, ${count} sản phẩm`}>
          <span aria-hidden="true">🛍</span>
          <span className="cart-label">Giỏ hàng</span>
          <span className="cart-count">{count}</span>
        </Link>
      </div>
    </header>
  )
}
