// Footer.js
import React from 'react';
import { useSelector } from "react-redux";
const Footer = () => {
  const userRole = useSelector((state) => state.user.role);
  return (
    <footer className="restaurantFooter__container">
      {userRole=='Customer'?
      '':
      <div className="restaurantFooter__bottom">
      <p>&copy; {new Date().getFullYear()} Restaurant Management Software. All rights reserved.</p>
    </div>
      }

      
    </footer>
  );
};

export default Footer;
