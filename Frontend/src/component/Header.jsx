import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

function Header({ cartAllProduct }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/LoginSignUp");
  };

  return (
    <div className="container-fluid bg-primary">
      <div className="row">
        <div className="col-12 d-flex justify-content-between align-items-center px-3 px-md-5 py-3">
          
          {/* Left Nav */}
          <ul className="d-flex gap-3 gap-md-5 align-items-center m-0 p-0">
            <NavLink to="/" className="text-light text-decoration-none">Home</NavLink>
            <NavLink to="/About" className="text-light text-decoration-none">About</NavLink>
            <NavLink to="/Contact" className="text-light text-decoration-none">Contact</NavLink>
          </ul>

          {/* Right Nav */}
          <div className="d-flex align-items-center gap-3 position-relative">
            
            {/* User Info / Login */}
            {user ? (
              <div 
                className="text-light position-relative user-dropdown"
                onMouseEnter={() => setShowDropdown(true)}
                onMouseLeave={() => setShowDropdown(false)}
                style={{ cursor: 'pointer' }}
              >
                <span><i className="fa-regular fa-user me-2"></i>{user.name}</span>
                {showDropdown && (
                  <div 
                    className="position-absolute bg-white text-dark p-2 rounded shadow"
                    style={{ top: '100%', right: 0, zIndex: 999 }}
                  >
                    <button 
                      className="btn btn-sm btn-outline-danger w-100" 
                      onClick={handleLogout}
                    >
                      <i className="fa-solid fa-right-from-bracket me-1"></i> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <NavLink to="/LoginSignUp" className="text-light text-decoration-none">Login</NavLink>
            )}

            {/* Cart Icon */}
            <NavLink to="/Cart" className="text-light position-relative">
              <i className="fa-solid fa-cart-shopping fs-4"></i>
              <span 
                className="rounded-pill text-dark bg-warning position-absolute"
                style={{  top: '-10px',right: '-10px',  width: '20px',  height: '20px',  fontSize: '12px',  display: 'flex',  alignItems: 'center',  justifyContent: 'center' }}
              >
                {cartAllProduct?.length}
              </span>
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
