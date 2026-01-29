import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer ttm-bg ttm-bgcolor-darkgrey widget-footer clearfix">
      <div className="ttm-row-wrapper-bg-layer ttm-bg-layer" />
      <div className="container">
        <div className="first-footer">
          <div className="row">
            <div className="col-xs-12 col-sm-12 col-md-12 col-lg-6 widget-area">
              <h3>Sign Up To Get Latest Update</h3>
              <p>
                Sign up for our monthly newsletter for the latest news &amp;
                articles
              </p>
            </div>
            <div className="col-xs-12 col-sm-12 col-md-12 col-lg-6 widget-area">
              <form
                id="subscribe-form"
                className="newsletter-form"
                method="post"
                action="#"
                data-mailchimp="true"
              >
                <div className="mailchimp-inputbox clearfix" id="subscribe-content">
                  <p>
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter Your Email"
                      required=""
                    />
                  </p>
                  <p>
                    <button
                      className="submit ttm-btn ttm-btn-size-md ttm-btn-shape-squar ttm-btn-style-fill ttm-btn-color-skincolor"
                      type="submit"
                      onClick={(e) => { e.preventDefault() }}
                    >
                      Subscribe Now
                    </button>
                  </p>
                </div>
                <div id="subscribe-msg" />
              </form>
            </div>
          </div>
        </div>
        <div className="second-footer">
          <div className="row">
            <div className="col-xs-12 col-sm-6 col-md-6 col-lg-4 widget-area">
              <div className="widget widget_text clearfix">
                <div className="footer-logo">
                  <img
                    width={205}
                    height={65}
                    id="footer-logo-img"
                    className="img-fluid"
                    src="/assets/images/logo.png"
                    alt="image"
                  />
                </div>
                <div className="textwidget widget-text">
                  <p>
                    SS Interiors and Decors delivers modern, quality interior solutions for homes and offices in Jadcharla, focusing on durability, comfort, and reliable service.

                  </p>
                </div>
              </div>
            </div>
            <div className="col-xs-12 col-sm-6 col-md-6 col-lg-4 widget-area">
              <div className="widget widget_nav_menu clearfix">
                <h3 className="widget-title">Quick Links</h3>

                <ul id="menu-footer-service-link" className="menu">
                  <li><Link to="/">Home</Link></li>
                  <li><Link to="/services/architecture">Architecture</Link></li>

                  <li><Link to="/about">About Us</Link></li>
                  <li><Link to="/services/interior-work">Interior Work</Link></li>

                  <li><Link to="/services">Services</Link></li>
                  <li><Link to="/services/retail-designs">Retail Designs</Link></li>

                  <li><Link to="/projects">Portfolio</Link></li>
                  <li><Link to="/services/layouts">2D/3D Layouts</Link></li>

                  {/* <li><Link to="/blog">Latest News</Link></li> */}
                  <li><Link to="#">Latest News</Link></li>
                  <li><Link to="/services/interior-design">Interior Design</Link></li>

                  <li><Link to="/contact">Contact</Link></li>
                  <li><Link to="/services/decoration-art">Decoration Art</Link></li>
                </ul>


              </div>
            </div>
            <div className="col-xs-12 col-sm-6 col-md-12 col-lg-4 widget-area">
              <div className="widget widget-timing clearfix">
                <h3 className="widget-title">Contact</h3>
                <div className="featured-icon-box icon-align-before-content icon-ver_align-top style1">
                  <div className="featured-icon">
                    <div className="ttm-icon ttm-icon_element-onlytxt ttm-icon_element-color-skincolor ttm-icon_element-size-xs">
                      <i className="flaticon flaticon-call-1" />
                    </div>
                  </div>
                  <div className="featured-content">
                    <div className="featured-title">
                      <h3>Phone Number</h3>
                    </div>
                    <div className="featured-desc">
                      <p>+91 970 336 4936</p>
                    </div>
                  </div>
                </div>
                <div className="featured-icon-box icon-align-before-content icon-ver_align-top style1">
                  <div className="featured-icon">
                    <div className="ttm-icon ttm-icon_element-onlytxt ttm-icon_element-color-skincolor ttm-icon_element-size-xs">
                      <i className="flaticon flaticon-email" />
                    </div>
                  </div>
                  <div className="featured-content">
                    <div className="featured-title">
                      <h3>Email Address</h3>
                    </div>
                    <div className="featured-desc">
                      <p>ssinterioranddecors@gmail.com</p>
                    </div>
                  </div>
                </div>
                <div className="featured-icon-box icon-align-before-content icon-ver_align-top style1">
                  <div className="featured-icon">
                    <div className="ttm-icon ttm-icon_element-onlytxt ttm-icon_element-color-skincolor ttm-icon_element-size-xs">
                      <i className="flaticon flaticon-navigation" />
                    </div>
                  </div>
                  <div className="featured-content">
                    <div className="featured-title">
                      <h3>Location</h3>
                    </div>
                    <div className="featured-desc">
                      <a target="_blank" href="https://maps.app.goo.gl/k4dHcVA1LLTVoxvq6">
                        <p>Kalwakurthy Road, Jadcherla, Telangana 509302</p>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bottom-footer-text">
          <div className="row copyright">
            <div className="col-lg-7 col-md-8">
              <p className="mb-0 res-991-pb-15">
                Developed By  <a href="https://nikhil-ageeru.vercel.app/" target="_blank">Nikhil Shetty</a>
              </p>
            </div>
            <div className="col-lg-5 col-md-4">
              <div className="social-icons d-flex align-items-center justify-content-end">
                <ul className="list-inline">
                  <li>
                    <a target="_blank" href="https://api.whatsapp.com/message/K33MONSH2BGDG1">
                      <i className="fa fa-whatsapp" />
                    </a>
                  </li>
                  <li>
                    <a target="_blank" href="https://www.youtube.com/@SSInteriorsAndDecors-Jadcharla">
                      <i className="fa fa-youtube" />
                    </a>
                  </li>
                  <li>
                    <a target="_blank" href="https://www.instagram.com/ssinteriorsanddecors_jadcharla">
                      <i className="fa fa-instagram" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>

  )
}

export default Footer
