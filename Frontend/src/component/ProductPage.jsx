import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import productList from './data';
import toast, { Toaster } from 'react-hot-toast';

function ProductPage({ setProductId }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Mock additional images
  const productImages = [
    "https://m.media-amazon.com/images/I/71kbRVr8YfL.jpg",
    "https://m.media-amazon.com/images/I/71DSA+AvbVL._SX679_.jpg",
    "https://m.media-amazon.com/images/I/61d0vSsB2wL._SX679_.jpg"
  ];

  useEffect(() => {
    const foundProduct = productList.find(item => item.id === parseInt(id));
    if (foundProduct) {
      setProduct(foundProduct);
      setMainImage(foundProduct.img);
    }
  }, [id]);

  const handleAddToCart = () => {
    setProductId(product.id);
    toast.success(`${quantity} ${product.brand} added to cart!`);
  };

  const handleQuantityChange = (change) => {
    setQuantity(prev => Math.max(1, prev + change));
  };

  if (!product) return <div className="container py-5 text-center">Loading...</div>;

  return (
    <div className="product-page bg-light py-4">
      <Toaster position="top-center" />
      
      <div className="container">
        {/* Breadcrumb */}
        <nav className="mb-4">
          <Link to="/" className="text-decoration-none text-primary">Home</Link>
          <span className="mx-2">/</span>
          <span>{product.brand}</span>
        </nav>

        <div className="row g-4">
          {/* Image Gallery */}
          <div className="col-md-5">
            <div className="bg-white p-3 rounded shadow-sm mb-3">
              <div className="main-image-container text-center mb-3" style={{ height: '350px' }}>
                <img 
                  src={mainImage} 
                  alt={product.brand} 
                  className="img-fluid h-100"
                  style={{ objectFit: 'contain' }}
                />
              </div>
              <div className="d-flex justify-content-center gap-2">
                {productImages.map((img, index) => (
                  <div 
                    key={index} 
                    className={`thumbnail border p-1 ${mainImage === img ? 'border-primary' : ''}`}
                    style={{ width: '70px', height: '70px', cursor: 'pointer' }}
                    onClick={() => setMainImage(img)}
                  >
                    <img 
                      src={img} 
                      alt={`Thumbnail ${index + 1}`} 
                      className="img-fluid h-100 w-100"
                      style={{ objectFit: 'contain' }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="col-md-5">
            <div className="bg-white p-4 rounded shadow-sm">
              <h1 className="mb-2">{product.brand}</h1>
              <p className="text-muted mb-3">{product.details}</p>
              
              <div className="d-flex align-items-center mb-3">
                <div className="rating text-warning me-2">
                  ★★★★☆
                </div>
                <span className="text-primary small">(42 reviews)</span>
              </div>

              <div className="price-section mb-4">
                <h2 className="text-danger">{product.price}</h2>
                <span className="text-success small">
                  <span className="text-decoration-line-through text-muted me-2">₹{Math.round(parseFloat(product.price.replace(/[^0-9.]/g, '')) + 2000)}</span>
                  10% off
                </span>
              </div>

              <div className="d-flex gap-3 mb-4">
                <button 
                  className="btn btn-danger flex-grow-1 py-2"
                  onClick={handleAddToCart}
                >
                  {/* Shopping cart symbol: */}
                  🛒 ADD TO CART
                </button>
            
              </div>

              <div className="border-top pt-3">
                <h5 className="mb-2">Product Details</h5>
                <ul className="list-unstyled small">
                  <li className="mb-1"><strong>Brand:</strong> {product.brand}</li>
                  <li className="mb-1"><strong>Model:</strong> {product.details.split(':')[0]}</li>
                  <li className="mb-1"><strong>Material:</strong> Stainless Steel</li>
                  <li className="mb-1"><strong>Water Resistance:</strong> 50 meters</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductPage;