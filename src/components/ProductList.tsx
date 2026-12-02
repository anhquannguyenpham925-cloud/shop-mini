import ProductCard from './ProductCard'
import type { Product } from '../data/products'

type ProductListProps = {
  title: string
  items: Product[]
  onAdd: (product: Product) => void
}

export default function ProductList({ title, items, onAdd }: ProductListProps) {
  return (
    <section className="container products-section" id="products">
      <div className="section-heading">
        <div>
          <p className="section-kicker">GỢI Ý DÀNH CHO BẠN</p>
          <h2>{title}</h2>
        </div>
        <span className="product-count">{items.length} sản phẩm</span>
      </div>
      {items.length > 0 ? (
        <div className="product-grid">
          {items.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={onAdd}
            />
          ))}
        </div>
      ) : (
        <p className="empty-products">Không tìm thấy sản phẩm phù hợp.</p>
      )}
    </section>
  )
}
