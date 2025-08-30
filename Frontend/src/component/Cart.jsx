import React from 'react';
import toast, { Toaster } from 'react-hot-toast';

function Cart({ cartAllProduct, SetCartAllProduct }) {
  //new added
  const handleCheckout = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
  
    if (!user) {
      alert("Please login to proceed!");
      window.location.href = "/LoginSignUp";
      return;
    }
  
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user._id,
          name: user.name,
          email: user.email,
          products: cartAllProduct,
        }),
      });
    
      if (res.ok) {
        toast.success("Your order was placed successfully!");
        SetCartAllProduct([]); // Clear cart
      } else {
        toast.success("Order failed. Try again.");
      }
    } catch (err) {
      console.error("Checkout error:", err);
    }
    
  };
//new added end  
  const handleIncrement = (id) => {
    SetCartAllProduct((prevCart) =>
      prevCart.map((item) =>
        item?.id === id ? { ...item, count: item?.count + 1 } : item
      )
    );
  };

  const handleDecrement = (id) => {
    SetCartAllProduct((prevCart) =>
      prevCart.map((item) =>
        item?.id === id && item.count > 1 ? { ...item, count: item?.count - 1 } : item
      )
    );
  };

  const handleDeleteItem = (id) => {
    const filteredItem = cartAllProduct?.filter((item) => item?.id !== id);
    SetCartAllProduct(filteredItem);
  };

  const formatPrice = (price) => {
    return parseFloat(price.toString().replace(/[₹,]/g, "")) || 0;
  };

  const calculateTotalPrice = () => {
    if (!cartAllProduct || cartAllProduct.length === 0) return 0;

    return cartAllProduct
      .map((item) => item.count * formatPrice(item.price))
      .reduce((total, itemTotal) => total + itemTotal, 0);
  };

  return (
    <>
    <Toaster 
        position="top-center"
        toastOptions={{
          style: {
            fontSize: '14px',
            padding: '12px 20px',
          },
        }}
      />
    <div className="cart-container">
      <div className="cart-header">
        <h2>Your Shopping Cart</h2>
        <p className="cart-item-count">{cartAllProduct?.length || 0} {cartAllProduct?.length === 1 ? 'item' : 'items'}</p>
      </div>

      <div className="cart-content">
        {/* Cart Items Section */}
        <div className="cart-items">
          {cartAllProduct?.length > 0 ? (
            cartAllProduct?.map((product) => (
              <div key={product.id} className="cart-item">
                <div className="cart-item-image">
                  <img
                    src={product?.img}
                    alt={product?.brand}
                    loading="lazy"
                  />
                </div>
                <div className="cart-item-details">
                  <h3 className="cart-item-brand">{product?.brand}</h3>
                  <p className="cart-item-description">{product?.details}</p>
                  <p className="cart-item-price">{product?.price}</p>
                  
                  <div className="cart-item-actions">
                    <div className="quantity-control">
                      <button 
                        className="quantity-btn" 
                        onClick={() => handleDecrement(product?.id)}
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      <span className="quantity-value">{product?.count}</span>
                      <button 
                        className="quantity-btn" 
                        onClick={() => handleIncrement(product?.id)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <button 
                      className="delete-btn" 
                      onClick={() => handleDeleteItem(product?.id)}
                      aria-label="Remove item"
                    >
                      <i className="fa-solid fa-trash"></i> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-cart">
              <i className="fa-solid fa-cart-shopping"></i>
              <h3>Your cart is empty</h3>
              <p>Looks like you haven't added anything to your cart yet</p>
            </div>
          )}
        </div>

        {/* Cart Summary Section */}
        {cartAllProduct?.length > 0 && (
          <div className="cart-summary">
            <div className="summary-card">
              <h3>Order Summary</h3>
              
              <div className="summary-items">
                {cartAllProduct?.map((product) => (
                  <div key={product.id} className="summary-item">
                    <span className="item-name">{product.brand} × {product.count}</span>
                    <span className="item-price">₹{(product.count * formatPrice(product.price)).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              
              <div className="summary-total">
                <span>Total</span>
                <span className="total-price">₹{calculateTotalPrice().toFixed(2)}</span>
              </div>
              
              <button className="checkout-btn" onClick={handleCheckout}>
  Proceed to Checkout
</button>

              
            </div>
          </div>
        )}
      </div>
    </div>
    </>
  );
}

export default Cart;