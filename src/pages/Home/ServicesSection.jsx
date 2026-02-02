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
    {
      breakpoint: 992,
      settings: { slidesToShow: 2 },
    },
    {
      breakpoint: 767,
      settings: { slidesToShow: 1 },
    },
  ],
};


const ServicesSection = () => {
  return (
    <section className="ttm-row zero_padding-section mb-70 res-991-mb-0 bg-layer-equal-height clearfix">
      <div className="container">
        <div className="row">
          <div className="col-lg-8 col-md-12">
            {/* col-img-img-two */}
            <div className="ttm-bg ttm-col-bgcolor-yes ttm-left-span spacing-1 ttm-bgcolor-darkgrey z-index-2 mt-lg-0">
              <div className="ttm-col-wrapper-bg-layer ttm-bg-layer" />
              <div className="layer-content">
                {/* section title */}
                <div className="section-title">
                  <div className="title-header">
                    <h3>Services We Do</h3>
                    <h2 className="title">
                      Our Featured Services <br /> Interior Design Transformations
                    </h2>
                  </div>
                </div>
                {/* section title end */}
                <div className="mr_400 res-991-mr-0 mt-40 res-991-mt-20">
                  <Slider {...settings} className="slick_slider">

                    {/* ITEM 1 */}
                    <div className="featured-imagebox featured-imagebox-portfolio style1">
                      {/* featured-thumbnail */}
                      <div className="featured-thumbnail">
                        <Link to="/services/architecture">
                          <img
                            width={584}
                            height={760}
                            className="img-fluid"
                            src="/assets/images/portfolio/portfolio-01-584x760.jpg"
                            alt="image"
                          />
                        </Link>
                      </div>
                      {/* featured-thumbnail end*/}
                      <div className="featured-content">
                        <div className="featured-icon">
                          <div className="ttm-icon ttm-icon_element-onlytxt ttm-icon_element-color-skincolor ttm-icon_element-size-lg">
                            <i className="flaticon flaticon-workspace" />
                          </div>
                        </div>
                        <div className="featured-title">
                          <h3>
                            <Link to="/services/architecture">Architecture</Link>
                          </h3>
                        </div>
                        <div className="featured-desc">
                          <p>
                            We develop the full cycle of project documentation &amp; full details.
                            Our clients satisfaction is most
                          </p>
                        </div>
                        <div className="ttm-footer">
                          <Link
                            className="ttm-btn ttm-btn-size-md ttm-btn-shape-squar ttm-btn-style-border ttm-icon-btn-right ttm-btn-color-darkgrey"
                            to="/services/architecture"
                          >
                            Read More
                          </Link>
                        </div>
                      </div>
                    </div>


                    {/* ITEM 2 */}
                    <div className="featured-imagebox featured-imagebox-portfolio style1 active">
                      {/* featured-thumbnail */}
                      <div className="featured-thumbnail">
                        <Link to="/services/interior-work">
                          {" "}
                          <img
                            width={584}
                            height={760}
                            className="img-fluid"
                            src="/assets/images/portfolio/portfolio-02-584x760.jpg"
                            alt="image"
                          />
                        </Link>
                      </div>
                      {/* featured-thumbnail end*/}
                      <div className="featured-content">
                        <div className="featured-icon">
                          <div className="ttm-icon ttm-icon_element-onlytxt ttm-icon_element-color-skincolor ttm-icon_element-size-lg">
                            <i className="flaticon flaticon-staircase" />
                          </div>
                        </div>
                        <div className="featured-title">
                          <h3>
                            <Link to="/services/interior-work">Interior Work</Link>
                          </h3>
                        </div>
                        <div className="featured-desc">
                          <p>
                            We will take care of the interior designs, build &amp; management of all
                            kind of living projects
                          </p>
                        </div>
                        <div className="ttm-footer">
                          <Link
                            className="ttm-btn ttm-btn-size-md ttm-btn-shape-squar ttm-btn-style-border ttm-icon-btn-right ttm-btn-color-white"
                            to="/services/interior-work"
                          >
                            Read More
                          </Link>
                        </div>
                      </div>
                    </div>


                    {/* ITEM 3 */}
                    <div className="featured-imagebox featured-imagebox-portfolio style1">
                      {/* featured-thumbnail */}
                      <div className="featured-thumbnail">
                        <Link to="/services/retail-designs">
                          <img
                            width={584}
                            height={760}
                            className="img-fluid"
                            src="/assets/images/portfolio/portfolio-03-584x760.jpg"
                            alt="image"
                          />
                        </Link>
                      </div>
                      {/* featured-thumbnail end*/}
                      <div className="featured-content">
                        <div className="featured-icon">
                          <div className="ttm-icon ttm-icon_element-onlytxt ttm-icon_element-color-skincolor ttm-icon_element-size-lg">
                            <i className="flaticon flaticon-interior-design" />
                          </div>
                        </div>
                        <div className="featured-title">
                          <h3>
                            <Link to="/services/retail-designs">Retail Designs</Link>
                          </h3>
                        </div>
                        <div className="featured-desc">
                          <p>
                            We can help you with the retail interior design and third party
                            management to create best
                          </p>
                        </div>
                        <div className="ttm-footer">
                          <Link
                            className="ttm-btn ttm-btn-size-md ttm-btn-shape-squar ttm-btn-style-border ttm-icon-btn-right ttm-btn-color-darkgrey"
                            to="/services/retail-designs"
                          >
                            Read More
                          </Link>
                        </div>
                      </div>
                    </div>


                    {/* ITEM 4 */}
                    <div className="featured-imagebox featured-imagebox-portfolio style1">
                      {/* featured-thumbnail */}
                      <div className="featured-thumbnail">
                        <Link to="/services/layouts">
                          {" "}
                          <img
                            width={584}
                            height={760}
                            className="img-fluid"
                            src="/assets/images/portfolio/portfolio-04-584x760.jpg"
                            alt="image"
                          />
                        </Link>
                      </div>
                      {/* featured-thumbnail end*/}
                      <div className="featured-content">
                        <div className="featured-icon">
                          <div className="ttm-icon ttm-icon_element-onlytxt ttm-icon_element-color-skincolor ttm-icon_element-size-lg">
                            <i className="flaticon flaticon-stairs" />
                          </div>
                        </div>
                        <div className="featured-title">
                          <h3>
                            <Link to="/services/layouts">2D/3D Layouts</Link>
                          </h3>
                        </div>
                        <div className="featured-desc">
                          <p>
                            Device and implement business strategies that drive success for an
                            entire business
                          </p>
                        </div>
                        <div className="ttm-footer">
                          <Link
                            className="ttm-btn ttm-btn-size-md ttm-btn-shape-squar ttm-btn-style-border ttm-icon-btn-right ttm-btn-color-darkgrey"
                            to="/services/layouts"
                          >
                            Read More
                          </Link>
                        </div>
                      </div>
                    </div>


                  </Slider>

                </div>
              </div>
            </div>
            {/* col-img-bg-img-two end*/}
          </div>
          <div className="col-lg-4">
            <div className="col-bg-img-one ttm-bg ttm-col-bgimage-yes ttm-right-span spacing-2">
              <div className="ttm-col-wrapper-bg-layer ttm-bg-layer" />
              <div className="layer-content"></div>
            </div>
            {/* col-img-bg-img-one end*/}
            <img
              src="/assets/images/bg-image/col-bgimage-1.jpg"
              className="ttm-equal-height-image"
              alt="bg-image"
            />
          </div>
        </div>
        {/* row end */}
      </div>
    </section>
  )
}

export default ServicesSection
