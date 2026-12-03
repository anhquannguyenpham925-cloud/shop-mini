# ShopMini

Ứng dụng cửa hàng nhiều trang được xây dựng bằng React, TypeScript, React Router và Vite. Dữ liệu sản phẩm được tải từ JSON tĩnh trong `public/data/products.json`; giỏ hàng dùng Context và được lưu trong Local Storage.

## Chạy dự án

Yêu cầu Node.js và npm.

```bash
npm install
npm run dev
```

Mở địa chỉ Vite hiển thị trong terminal, thường là `http://localhost:5173`.

## Kiểm tra

```bash
npm run build
npm run lint
```

## Tính năng

- Trang chủ `/` với tìm kiếm, lọc danh mục và sắp xếp theo giá.
- Chi tiết sản phẩm `/products/:id`, danh mục `/category/:name`, giỏ hàng `/cart`, giới thiệu `/about` và trang 404.
- Header và Footer dùng chung qua Layout; điều hướng nội bộ không tải lại trang.
- Giỏ hàng dùng chung qua Context, giới hạn số lượng theo tồn kho và được giữ lại sau khi tải lại trang.
- Trang chi tiết gợi ý sản phẩm cùng danh mục; giỏ hàng có thể xóa từng sản phẩm hoặc xóa hết.
- Bố cục co giãn phù hợp với màn hình nhỏ.

## Cấu trúc chính

```text
src/
├── components/   # Layout, Header, Footer, Banner, danh mục và thẻ sản phẩm
├── context/      # CartContext
├── data/         # Kiểu Product và dữ liệu mẫu cho playground
├── hooks/        # useCart
├── pages/        # Các trang theo route
├── services/     # Đọc dữ liệu sản phẩm
└── utils/        # Giỏ hàng, lọc sản phẩm và định dạng giá
```

Danh sách sản phẩm chạy trong ứng dụng được phục vụ tại `/data/products.json`.
