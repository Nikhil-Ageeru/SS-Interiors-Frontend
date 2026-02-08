import React from "react";
import { Link, useLocation } from "react-router-dom";

const ServicesMenu = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <ul className="widget-menu">
      <li className={isActive("/services/curtains-blinds") ? "active" : ""}>
        <Link to="/services/curtains-blinds">Curtains & Window Blinds</Link>
      </li>

      <li className={isActive("/services/wallpapers") ? "active" : ""}>
        <Link to="/services/wallpapers">Designer Wallpapers</Link>
      </li>

      <li className={isActive("/services/furniture") ? "active" : ""}>
        <Link to="/services/furniture">Custom Furniture</Link>
      </li>

      <li className={isActive("/services/lighting") ? "active" : ""}>
        <Link to="/services/lighting">Lighting Design</Link>
      </li>
    </ul>
  );
};

export default ServicesMenu;
