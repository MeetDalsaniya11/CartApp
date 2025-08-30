import React from 'react';
import productList from './data';
import toast, { Toaster } from 'react-hot-toast';


function Home({ setProductId }) {
  //new added
  
  const handleAddToCart = (id) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      toast.error("Please login to add items to cart!");
      window.location.href = "/LoginSignUp";
      return;
    }
    
    setProductId(id);
    toast.success("🛒 Product added Successfully!");
  };
  
//new added end  

  return (
    <div className="home-container">
      <Toaster 
        position="top-center"
        toastOptions={{
          style: {
            fontSize: '14px',
            padding: '12px 20px',
          },
        }}
      />
      
      <div className="product-grid">
        {productList?.map((product) => (
          <div className="product-card" key={product?.id}>
            <div className="product-image-container">
              <img 
                src={product?.img} 
                alt={product?.brand} 
                className="product-image" 
                loading="lazy"
              />
            </div>
            
            <div className="product-details">
              <h3 className="product-brand">{product?.brand}</h3>
              <p className="product-title">{product?.details}</p>
              <div className="product-price-container">
                <span className="product-price">{product?.price}</span>
              </div>
            </div>
            
            <button 
              className="add-to-cart-btn" 
              onClick={() => handleAddToCart(product?.id)}
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;