import React, { useState } from 'react';
import './Navbar.css';
import { useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const [showSubMenu, setShowSubMenu] = useState(false);

  return (
    <nav className="navbar">
      <div className='nvbar'>
      <div className="logo" onClick={() => window.scrollTo(0, 0)}>
       InventApp
      </div>
      <div
          className="accueil-menu"
          onMouseEnter={() => setShowSubMenu(true)}
          onMouseLeave={() => setShowSubMenu(false)}

        >
          <button className="nav-button">Accueil ▼</button>
          {showSubMenu && (
            <div className="submenu">
            <div onClick={() => navigate('/accueil')}>Inventaire</div>
            <div onClick={() => navigate('/historique')}>Historique</div>
            
          </div>
        )}
      </div>
    </div>

        <div> <button className="nav-button" onClick={() => navigate('/signin')}>Sign In</button>
        <button className="nav-button" onClick={() => navigate('/signup')}>Sign Up</button>
      </div>
    </nav>
  );
}

export default Navbar;
