import { useEffect, useState } from 'react'
import Banner from '../components/Banner'
import CategoryList from '../components/CategoryList'
import ProductList from '../components/ProductList'
import SearchBar from '../components/SearchBar'
import type { Product } from '../data/products'
import { getProducts } from '../services/productService'
import { filterProducts, getCategories } from '../utils/product'
import type { SortOrder } from '../utils/product'

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [keyword, setKeyword] = useState('')
  const [category, setCategory] = useState('')
  const [sort, setSort] = useState<SortOrder | ''>('')

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((requestError: Error) => setError(requestError.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="container status">Đang tải sản phẩm...</p>
  if (error) return <p className="container status error">{error}</p>

  const categories = getCategories(products)
  const visibleProducts = filterProducts(products, {
    keyword,
    category: category || undefined,
    sort: sort || undefined,
  })

  return (
    <>
      <Banner />
      <CategoryList
        categories={categories}
        selectedCategory={category}
        onSelectCategory={(selected) =>
          setCategory((current) => (current === selected ? '' : selected))
        }
      />
      <SearchBar
        keyword={keyword}
        category={category}
        sort={sort}
        categories={categories}
        onKeywordChange={setKeyword}
        onCategoryChange={setCategory}
        onSortChange={setSort}
      />
      <ProductList title="Sản phẩm" items={visibleProducts} />
    </>
  )
}
