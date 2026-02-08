import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { Link } from "react-router-dom";

const settings = {
  slidesToShow: 4,
  slidesToScroll: 1,
  arrows: false,
  autoplay: false,
  infinite: true,
  responsive: [
    { breakpoint: 992, settings: { slidesToShow: 2 } },
    { breakpoint: 767, settings: { slidesToShow: 1 } },
  ],
};

const ServicesSection = () => {
  return (
    <section className="ttm-row zero_padding-section mb-70 res-991-mb-0 bg-layer-equal-height clearfix">
      <div className="container">
        <div className="row">
          <div className="col-lg-8 col-md-12">
            <div className="ttm-bg ttm-col-bgcolor-yes ttm-left-span spacing-1 ttm-bgcolor-darkgrey z-index-2 mt-lg-0">
              <div className="ttm-col-wrapper-bg-layer ttm-bg-layer" />
              <div className="layer-content">

                <div className="section-title">
                  <div className="title-header">
                    <h3>Services We Offer</h3>
                    <h2 className="title">Interior Solutions for Modern Homes</h2>
                  </div>
                </div>

                <div className="mr_400 res-991-mr-0 mt-40 res-991-mt-20">
                  <Slider {...settings} className="slick_slider">

                    {/* Curtains & Blinds */}
                    <div className="featured-imagebox featured-imagebox-portfolio style1">
                      <div className="featured-thumbnail">
                        <Link to="/services/curtains-blinds">
                          <img width={584} height={760} className="img-fluid" src="/assets/images/services/curtains.jpg" alt="Curtains and blinds" />
                        </Link>
                      </div>
                      <div className="featured-content">
                        <div className="featured-icon">
                          <div className="ttm-icon ttm-icon_element-onlytxt ttm-icon_element-color-skincolor ttm-icon_element-size-lg">
                            <i className="flaticon flaticon-interior-design"></i>

                          </div>
                        </div>
                        <div className="featured-title">
                          <h3><Link to="/services/curtains-blinds">Curtains & Blinds</Link></h3>
                        </div>
                        <div className="featured-desc">
                          <p>Stylish window solutions for light control, privacy, and elegant room décor.</p>
                        </div>
                        <div className="ttm-footer">
                          <Link className="ttm-btn ttm-btn-size-md ttm-btn-style-border" to="/services/curtains-blinds">Read More</Link>
                        </div>
                      </div>
                    </div>

                    

                    {/* Furniture */}
                    <div className="featured-imagebox featured-imagebox-portfolio style1">
                      <div className="featured-thumbnail">
                        <Link to="/services/furniture">
                          <img width={584} height={760} className="img-fluid" src="/assets/images/services/lighting.jpeg" alt="Custom furniture" />
                        </Link>
                      </div>
                      <div className="featured-content">
                        <div className="featured-icon">
                          <div className="ttm-icon ttm-icon_element-onlytxt ttm-icon_element-color-skincolor ttm-icon_element-size-lg">
                            <i className="flaticon flaticon-interior-design-1" />
                          </div>
                        </div>
                        <div className="featured-title">
                          <h3><Link to="/services/furniture">Custom Furniture</Link></h3>
                        </div>
                        <div className="featured-desc">
                          <p>Furniture designed to fit your space perfectly with comfort and durability.</p>
                        </div>
                        <div className="ttm-footer">
                          <Link className="ttm-btn ttm-btn-size-md ttm-btn-style-border" to="/services/furniture">Read More</Link>
                        </div>
                      </div>
                    </div>

{/* Wallpapers */}
                    <div className="featured-imagebox featured-imagebox-portfolio style1 active">
                      <div className="featured-thumbnail">
                        <Link to="/services/wallpapers">
                          <img width={584} height={760} className="img-fluid" src="/assets/images/services/wallpaper.jpeg" alt="Designer wallpapers" />
                        </Link>
                      </div>
                      <div className="featured-content">
                        <div className="featured-icon">
                          <div className="ttm-icon ttm-icon_element-onlytxt ttm-icon_element-color-skincolor ttm-icon_element-size-lg">
                            <i className="flaticon flaticon-wardrobe" />
                          </div>
                        </div>
                        <div className="featured-title">
                          <h3><Link to="/services/wallpapers">Designer Wallpapers</Link></h3>
                        </div>
                        <div className="featured-desc">
                          <p>Modern textures and patterns to give your walls a fresh and premium look.</p>
                        </div>
                        <div className="ttm-footer">
                          <Link className="ttm-btn ttm-btn-size-md ttm-btn-shape-squar ttm-btn-style-border ttm-icon-btn-right ttm-btn-color-white" to="/services/wallpapers">
                            Read More
                          </Link>
                        </div>
                      </div>
                    </div>

                    
                    {/* Lighting */}
                    <div className="featured-imagebox featured-imagebox-portfolio style1">
                      <div className="featured-thumbnail">
                        <Link to="/services/lighting">
                          <img width={584} height={760} className="img-fluid" src="/assets/images/services/lighting.jpeg" alt="Interior lighting" />
                        </Link>
                      </div>
                      <div className="featured-content">
                        <div className="featured-icon">
                          <div className="ttm-icon ttm-icon_element-onlytxt ttm-icon_element-color-skincolor ttm-icon_element-size-lg">
                            <i className="flaticon flaticon-interior-design-2" />
                          </div>
                        </div>
                        <div className="featured-title">
                          <h3><Link to="/services/lighting">Lighting Design</Link></h3>
                        </div>
                        <div className="featured-desc">
                          <p>Ambient and decorative lighting to create a warm, modern atmosphere.</p>
                        </div>
                        <div className="ttm-footer">
                          <Link className="ttm-btn ttm-btn-size-md ttm-btn-style-border" to="/services/lighting">Read More</Link>
                        </div>
                      </div>
                    </div>

                  </Slider>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="col-bg-img-one ttm-bg ttm-col-bgimage-yes ttm-right-span spacing-2">
              <div className="ttm-col-wrapper-bg-layer ttm-bg-layer" />
              <div className="layer-content"></div>
            </div>
            <img src="/assets/images/bg-image/col-bgimage-1.jpg" className="ttm-equal-height-image" alt="Interior background" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
