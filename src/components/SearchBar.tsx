import type { SortOrder } from '../utils/product'

type SearchBarProps = {
  keyword: string
  category: string
  sort: SortOrder | ''
  categories: string[]
  onKeywordChange: (value: string) => void
  onCategoryChange: (value: string) => void
  onSortChange: (value: SortOrder | '') => void
}

export default function SearchBar({
  keyword,
  category,
  sort,
  categories,
  onKeywordChange,
  onCategoryChange,
  onSortChange,
}: SearchBarProps) {
  return (
    <div className="container search-bar">
      <input
        type="search"
        placeholder="Tìm sản phẩm..."
        aria-label="Tìm sản phẩm"
        value={keyword}
        onChange={(event) => onKeywordChange(event.target.value)}
      />
      <select
        aria-label="Lọc theo danh mục"
        value={category}
        onChange={(event) => onCategoryChange(event.target.value)}
      >
        <option value="">Tất cả danh mục</option>
        {categories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
      <select
        aria-label="Sắp xếp theo giá"
        value={sort}
        onChange={(event) =>
          onSortChange(event.target.value as SortOrder | '')
        }
      >
        <option value="">Sắp xếp mặc định</option>
        <option value="asc">Giá tăng dần</option>
        <option value="desc">Giá giảm dần</option>
      </select>
    </div>
  )
}
