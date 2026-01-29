import React from "react";
import { Link, useLocation } from "react-router-dom";

const ServicesMenu = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <ul className="widget-menu">
      <li className={isActive("/services/architecture") ? "active" : ""}>
        <Link to="/services/architecture">Architecture</Link>
      </li>

      <li className={isActive("/services/interior-work") ? "active" : ""}>
        <Link to="/services/interior-work">Interior Work</Link>
      </li>

      <li className={isActive("/services/retail-designs") ? "active" : ""}>
        <Link to="/services/retail-designs">Retail Designs</Link>
      </li>

      <li className={isActive("/services/layouts") ? "active" : ""}>
        <Link to="/services/layouts">2D/3D Layouts</Link>
      </li>

      <li className={isActive("/services/interior-design") ? "active" : ""}>
        <Link to="/services/interior-design">Inter Design</Link>
      </li>

      <li className={isActive("/services/decoration-art") ? "active" : ""}>
        <Link to="/services/decoration-art">Decoration Art</Link>
      </li>
    </ul>
  );
};

export default ServicesMenu;
