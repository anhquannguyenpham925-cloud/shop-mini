type HeaderProps = {
  cartCount: number
  onCartClick: () => void
}

export default function Header({ cartCount, onCartClick }: HeaderProps) {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#" className="logo" aria-label="ShopMini - Trang chủ">
          shop<span>mini</span>
          <span className="logo-dot">.</span>
        </a>
        <nav className="nav" aria-label="Điều hướng chính">
          <a className="nav-active" href="#">
            Trang chủ
          </a>
          <a href="#products">Sản phẩm</a>
          <a href="#footer">Về chúng tôi</a>
        </nav>
        <button
          className="cart-link"
          type="button"
          aria-label={`Giỏ hàng, ${cartCount} sản phẩm`}
          onClick={onCartClick}
        >
          <span aria-hidden="true">🛍</span>
          <span className="cart-label">Giỏ hàng</span>
          <span className="cart-count">{cartCount}</span>
        </button>
      </div>
    </header>
  )
}
