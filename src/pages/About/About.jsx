import { Link } from 'react-router-dom'

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ServicesSection from '../Home/ServicesSection';
import AchivementsSection from '../../components/AchivementsSection';



const About = () => {
  return (
    <>
      <div className="ttm-page-title-row">
        <div className="ttm-page-title-row-inner">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-12">
                <div className="page-title-heading">
                  <h2 className="title">About Us</h2>
                </div>
                <div className="breadcrumb-wrapper">
                  <div className="container">
                    <div className="breadcrumb-wrapper-inner">
                      <span>
                        <Link
                          title="Go to SS Interiors and Decors."
                          to="/"
                          className="home"
                        >
                          <i className="themifyicon ti-home" />
                          &nbsp;&nbsp;Home
                        </Link>
                      </span>
                      <span className="ttm-bread-sep">&nbsp; / &nbsp;</span>
                      <span>About us 1</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="site-main">
        {/*welcome-section*/}
        <section className="ttm-row welcome-section clearfix">
          <div className="container">
            <div className="row">
              <div className="col-lg-7 col-md-8">
                <div className="d-flex">
                  <div className="col">
                    {/* ttm_single_image-wrapper */}
                    <div className="ttm_single_image-wrapper pt-50">
                      <img
                        width={320}
                        height={500}
                        className="img-fluid"
                        src="/assets/images/single-img-05.png"
                        alt="single_02"
                      />
                    </div>
                  </div>
                  <div className="col">
                    {/* ttm_single_image-wrapper */}
                    <div className="ttm_single_image-wrapper">
                      <img
                        width={320}
                        height={500}
                        className="img-fluid"
                        src="/assets/images/single-img-06.png"
                        alt="single_03"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-5 col-md-12">
                <div className="pt-40 res-991-pt-0 res-991-mt-45">
                  <div className="section-title">
                    <div className="title-heade">
                      <h3>About Us</h3>
                      <h2 className="title">
                        Your Local Partner for Simple & Stylish Interiors
                      </h2>
                    </div>
                  </div>

                  <div className="pb-15 res-991-pb-0">
                    <p>
                      At SS Interiors & Decors, we help homes and small offices look better,
                      feel more comfortable, and function smoothly. We specialize in curtains,
                      window blinds, designer wallpapers, custom furniture, and lighting
                      solutions. We guide customers properly, use good
                      quality materials, and deliver neat, reliable work at fair prices.
                    </p>
                  </div>

                  <div className="row">
                    <div className="col-md-6">
                      <ul className="ttm-list ttm-list-style-icon">
                        <li>
                          <i className="flaticon-work-done ttm-textcolor-skincolor" />
                          <span className="ttm-list-li-content">
                            Honest and clear pricing
                          </span>
                        </li>
                        <li>
                          <i className="flaticon-work-done ttm-textcolor-skincolor" />
                          <span className="ttm-list-li-content">
                            Friendly design guidance
                          </span>
                        </li>
                      </ul>
                    </div>

                    <div className="col-md-6">
                      <ul className="ttm-list ttm-list-style-icon">
                        <li>
                          <i className="flaticon-work-done ttm-textcolor-skincolor" />
                          <span className="ttm-list-li-content">
                            Vastu-friendly options
                          </span>
                        </li>
                        <li>
                          <i className="flaticon-work-done ttm-textcolor-skincolor" />
                          <span className="ttm-list-li-content">
                            Designs for every budget
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <Link
                    className="ttm-btn ttm-btn-size-md ttm-btn-shape-squar ttm-btn-style-border ttm-icon-btn-right ttm-btn-color-darkgrey mt-40 res-991-mt-30"
                    to="/services"
                    tabIndex={0}
                  >
                    View Our Services
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>
        {/*welcome-section end*/}
        {/*zero_padding-section*/}
        <ServicesSection />
        {/*zero_padding-section end*/}
        {/* procedure-section */}
        <section className="ttm-row procedure-section clearfix">
          <div className="container">
            <div className="row">
              <div className="col-lg-7 col-md-8 col-sm-10 m-auto">
                <div className="section-title title-style-center_text">
                  <div className="title-header">
                    <h3>How We Work</h3>
                    <h2 className="title">Simple Steps to Transform Your Space</h2>
                  </div>
                  <p>
                    We keep the interior process clear and stress-free. From your first
                    idea to final installation, we guide you at every step.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-12">
              <div className="featuredbox-number processbox">
                <div className="row">

                  {/* Step 1 */}
                  <div className="col-lg-3 col-md-6 col-sm-6">
                    <div className="featured-icon-box icon-align-top-content style4">
                      <div className="featured-icon">
                        <div className="ttm-icon ttm-icon_element-border ttm-icon_element-color-skincolor ttm-icon_element-size-xl ttm-icon_element-style-rounded">
                          <i className="flaticon flaticon-workspace flaticon-interior-design-1" />
                          <span className="ttm-num" />
                        </div>
                      </div>
                      <div className="featured-content">
                        <div className="featured-title featured-title-11">
                          <h3>Consultation</h3>
                        </div>
                        <div className="featured-desc">
                          <p>
                            We listen to your ideas, needs, and budget to understand
                            what kind of interior you want.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="col-lg-3 col-md-6 col-sm-6">
                    <div className="featured-icon-box icon-align-top-content style4">
                      <div className="featured-icon">
                        <div className="ttm-icon ttm-icon_element-border ttm-icon_element-color-skincolor ttm-icon_element-size-xl ttm-icon_element-style-rounded">
                          <i className="flaticon flaticon-workspace" />
                          <span className="ttm-num" />
                        </div>
                      </div>
                      <div className="featured-content">
                        <div className="featured-title featured-title-11">
                          <h3>Design & Selection</h3>
                        </div>
                        <div className="featured-desc">
                          <p>
                            We help you choose the right materials, colors, curtains,
                            wallpapers, furniture, and lighting.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="col-lg-3 col-md-6 col-sm-6">
                    <div className="featured-icon-box icon-align-top-content style4">
                      <div className="featured-icon">
                        <div className="ttm-icon ttm-icon_element-border ttm-icon_element-color-skincolor ttm-icon_element-size-xl ttm-icon_element-style-rounded">
                          <i className="flaticon flaticon-interior-design" />
                          <span className="ttm-num" />
                        </div>
                      </div>
                      <div className="featured-content">
                        <div className="featured-title featured-title-11">
                          <h3>Installation</h3>
                        </div>
                        <div className="featured-desc">
                          <p>
                            Our team installs everything carefully with clean and
                            professional finishing.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 4 */}
                  <div className="col-lg-3 col-md-6 col-sm-6">
                    <div className="featured-icon-box icon-align-top-content style4">
                      <div className="featured-icon">
                        <div className="ttm-icon ttm-icon_element-border ttm-icon_element-color-skincolor ttm-icon_element-size-xl ttm-icon_element-style-rounded">
                          <i className="flaticon flaticon-work-done" />
                          <span className="ttm-num" />
                        </div>
                      </div>
                      <div className="featured-content">
                        <div className="featured-title featured-title-11">
                          <h3>Final Check & Handover</h3>
                        </div>
                        <div className="featured-desc">
                          <p>
                            We review the work with you and make sure everything is
                            perfect and ready to use.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </section>

        {/* procedure-section end */}
        {/*fid-section*/}
        <AchivementsSection />
        {/*fid-section end*/}

      </div>
    </>

  )
}

export default About
