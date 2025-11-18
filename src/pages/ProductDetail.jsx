import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <div className="text-center mt-5">Loading...</div>;

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-6">
            <img src={product.thumbnail} alt={product.title} className="img-fluid border rounded mb-2" />
            <div className="d-flex gap-2 overflow-auto">
                {product.images?.map((img, index) => (
                    <img key={index} src={img} style={{width: 80, height: 80, objectFit: 'cover'}} className="border" />
                ))}
            </div>
        </div>
        <div className="col-md-6">
          <h2>{product.title}</h2>
          <p className="text-muted">{product.description}</p>
          <h4 className="text-danger">${product.price}</h4>
          <p>Rating: <span className="badge bg-warning text-dark">{product.rating} ⭐</span></p>
          <hr />
          <h5>Đánh giá (Reviews):</h5>
          <ul className="list-group list-group-flush">
            {product.reviews?.map((review, index) => (
              <li key={index} className="list-group-item">
                <strong>{review.reviewerName}</strong> <span className="text-warning">({review.rating}*)</span>
                <p className="mb-0 small">{review.comment}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;