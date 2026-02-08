import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

const Header = () => {
  const location = useLocation();
  const path = location.pathname;

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header id="masthead" className="header ttm-header-style-01">
      <div id="site-header-menu" className="site-header-menu">
        <div className="site-header-menu-inner ttm-stickable-header">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="site-navigation d-flex flex-row align-items-center justify-content-between">

                  {/* logo */}
                  <div className="site-branding">
                    <Link className="home-link" to="/" onClick={closeMenu}>
                      <img
                        id="logo-img"
                        width={167}
                        height={53}
                        className="img-fluid"
                        src="/assets/images/logo.png"
                        alt="logo"
                      />
                    </Link>
                  </div>

                  <div className="d-flex flex-row">
                    {/* mobile button */}
                    <div
                      className={`btn-show-menu-mobile menubar menubar--squeeze ${menuOpen ? "is-active" : ""}`}
                      onClick={() => setMenuOpen(!menuOpen)}
                    >
                      <span className="menubar-box">
                        <span className="menubar-inner" />
                      </span>
                    </div>

                    {/* menu */}
                    <nav className={`main-menu menu-mobile ${menuOpen ? "show" : ""}`} id="menu">
  <ul className="menu" onClick={closeMenu}>


                        <li className="mega-menu-item">
                          <Link to="/" onClick={closeMenu}>Home</Link>
                        </li>

                        <li className="mega-menu-item">
                          <Link to="/about" onClick={closeMenu}>About Us</Link>
                        </li>

                        <li className="mega-menu-item">
                          <Link to="/services" className="mega-menu-link" onClick={closeMenu}>
                            Services
                          </Link>

                          <ul className="mega-submenu">
                            <li>
                              <Link to="/services/curtains-blinds" onClick={closeMenu}>
                                Curtains & Window Blinds
                              </Link>
                            </li>
                            <li>
                              <Link to="/services/wallpapers" onClick={closeMenu}>
                                Designer Wallpapers
                              </Link>
                            </li>
                            <li>
                              <Link to="/services/furniture" onClick={closeMenu}>
                                Custom Furniture
                              </Link>
                            </li>
                            <li>
                              <Link to="/services/lighting" onClick={closeMenu}>
                                Lighting Design
                              </Link>
                            </li>
                          </ul>
                        </li>

                        <li className="mega-menu-item">
                          <Link to="/projects" onClick={closeMenu}>Projects</Link>
                        </li>

                        <li className="mega-menu-item">
                          <Link to="/contact" onClick={closeMenu}>Contact Us</Link>
                        </li>

                      </ul>
                    </nav>

                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
