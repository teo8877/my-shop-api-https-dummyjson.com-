import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getProducts } from '../services/productService';
const Home = () => {
  const [products, setProducts] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [totalPages, setTotalPages] = useState(0); // 1. Thêm state tổng số trang
  // Lấy page từ URL, mặc định là 1
  const page = parseInt(searchParams.get('page')) || 1;
  const limit = 30;
  const skip = (page - 1) * limit;

  useEffect(() => {
  const fetchData = async () => {
    const data = await getProducts(skip, limit); // Gọi hàm service
    if (data) {
      setProducts(data.products);
      // 2. Tính tổng số trang: Tổng SP / Số SP mỗi trang
        setTotalPages(Math.ceil(data.total / limit));
    }
  };
  fetchData();
}, [page]);
const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) {
      setSearchParams({ page: newPage });
      window.scrollTo(0, 0);
    }
  };
// 3. Tạo mảng số trang để render [1, 2, 3, 4...]
  // Lưu ý: Nếu trang quá nhiều (vd: 100 trang) cần logic rút gọn (1, 2 ... 99, 100).
  // Ở đây dummyjson ít trang nên ta render hết.
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);


  return (
    <div className="container">
      <div className="row">
        {products.map(product => (
          <div className="col-md-4 mb-4" key={product.id}>
            <div className="card h-100">
              <img src={product.thumbnail} className="card-img-top" alt={product.title} style={{height: '200px', objectFit: 'contain'}} />
              <div className="card-body">
                <h5 className="card-title text-truncate">{product.title}</h5>
                <p className="card-text fw-bold text-danger">${product.price}</p>
                <Link to={`/product/${product.id}`} className="btn btn-primary btn-sm">Xem chi tiết</Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 4. Giao diện phân trang xịn của Bootstrap */}
      <nav className="mt-4 d-flex justify-content-center">
        <ul className="pagination">
          
          {/* Nút Previous */}
          <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => handlePageChange(page - 1)}>Prev</button>
          </li>

          {/* Danh sách số trang */}
          {pageNumbers.map(num => (
            <li key={num} className={`page-item ${page === num ? 'active' : ''}`}>
              <button className="page-link" onClick={() => handlePageChange(num)}>
                {num}
              </button>
            </li>
          ))}

          {/* Nút Next */}
          <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => handlePageChange(page + 1)}>Next</button>
          </li>

        </ul>
      </nav>
    </div>
  );
};

export default Home;