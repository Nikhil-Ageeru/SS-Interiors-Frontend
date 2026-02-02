import { Link, useLocation } from "react-router-dom";

const Header = () => {

  const location = useLocation();
  const path = location.pathname;

  return (
    <header id="masthead" className="header ttm-header-style-01">
      {/* site-header-menu */}
      <div id="site-header-menu" className="site-header-menu">
        <div className="site-header-menu-inner ttm-stickable-header">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                {/*site-navigation */}
                <div className="site-navigation d-flex flex-row align-items-center justify-content-between">
                  {/* site-branding */}
                  <div className="site-branding ">
                    <Link
                      className="home-link"
                      to="/"
                      title="SS Interiors & Decors"
                      rel="home"
                    >
                      <img
                        id="logo-img"
                        width={167}
                        height={53}
                        className="img-fluid"
                        src="/assets/images/logo.png"
                        alt="logo-img"
                      />
                    </Link>
                  </div>
                  {/* site-branding end */}
                  <div className="d-flex flex-row">
                    <div className="btn-show-menu-mobile menubar menubar--squeeze">
                      <span className="menubar-box">
                        <span className="menubar-inner" />
                      </span>
                    </div>
                    {/* menu */}
                    <nav className="main-menu menu-mobile" id="menu">
                      <ul className="menu">
                        <li className={`mega-menu-item ${path === "/" ? "active" : ""}`}>
                          <Link to="/" className="mega-menu-link">Home</Link>
                        </li>

                        <li className={`mega-menu-item ${path === "/about" ? "active" : ""}`}>
                          <Link to="/about" className="mega-menu-link">About Us</Link>
                        </li>

                        <li className={`mega-menu-item ${path.startsWith("/services") ? "active" : ""}`}>
                          <Link to="/services" className="mega-menu-link">Services</Link>

                          <ul className="mega-submenu">
                            <li className={path === "/services/architecture" ? "active" : ""}>
                              <Link to="/services/architecture">Architecture</Link>
                            </li>
                            <li className={path === "/services/interior-work" ? "active" : ""}>
                              <Link to="/services/interior-work">Interior Work</Link>
                            </li>
                            <li className={path === "/services/retail-designs" ? "active" : ""}>
                              <Link to="/services/retail-designs">Retail Designs</Link>
                            </li>
                            <li className={path === "/services/layouts" ? "active" : ""}>
                              <Link to="/services/layouts">2D/3D Layouts</Link>
                            </li>
                            <li className={path === "/services/interior-design" ? "active" : ""}>
                              <Link to="/services/interior-design">Interior Design</Link>
                            </li>
                            <li className={path === "/services/decoration-art" ? "active" : ""}>
                              <Link to="/services/decoration-art">Decoration Art</Link>
                            </li>
                          </ul>
                        </li>

                        <li className={`mega-menu-item ${path === "/projects" ? "active" : ""}`}>
                          <Link to="/projects" className="mega-menu-link">Projects</Link>
                        </li>

                        {/* <li className={`mega-menu-item ${path === "/blog" ? "active" : ""}`}>
                          <Link to="/blog" className="mega-menu-link">Blog</Link>
                        </li> */}

                        <li className={`mega-menu-item ${path === "/contact" ? "active" : ""}`}>
                          <Link to="/contact">Contact Us</Link>
                        </li>
                      </ul>
                    </nav>
                    {/* menu end */}

                  </div>
                </div>
                {/* site-navigation end*/}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* site-header-menu end*/}
    </header>

  )
}

export default Header
