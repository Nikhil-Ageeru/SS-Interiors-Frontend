import React from 'react'
import ServicesContact from './ServicesContact'
import ServicesMenu from './ServicesMenu'
import SideGallary from './SideGallary'
import Breadcrumb from '../../components/Breadcrumb'

const Furniture = () => {
  return (
    <>
      <Breadcrumb title="Custom Furniture" />

      <div className="site-main">
        <div className="ttm-row sidebar ttm-sidebar-left ttm-bgcolor-white clearfix">
          <div className="container">
            <div className="row">

              <div className="col-lg-4 widget-area sidebar-left">
                <aside className="widget widget-nav-menu">
                  <h3 className="widget-title">More Services</h3>
                  <ServicesMenu />
                </aside>
                <ServicesContact />
                <SideGallary />
              </div>

              <div className="col-lg-8 content-area">
                <article className="ttm-service-single-content-area">
                  <h2>Custom Furniture Designed for Your Space</h2>

                  <div className="ttm-service-featured-wrapper ttm-featured-wrapper">
                    <div className="ttm_single_image-wrapper pt-20 mb-20 res-991-mb-30">
                      <img
                        width={799}
                        height={350}
                        className="img-fluid rounded-1"
                        src="/assets/images/projects/4669c8db23.jpg"
                        alt="Custom furniture"
                      />
                    </div>
                  </div>

                  <div className="ttm-service-classic-content">
                    <p>
                      Finding the right furniture for your space can be difficult.
                      That’s why we design custom furniture that perfectly fits
                      your room size, layout, and daily needs. Our goal is to
                      create furniture that looks good, feels comfortable, and
                      lasts for years.
                    </p>

                    <p>
                      From sofas and wardrobes to storage units and office
                      furniture, we provide practical and stylish solutions for
                      homes and commercial spaces.
                    </p>

                    <div className="pt-10">
                      <div className="row">
                        <div className="col-md-6">
                          <div className="text-content">
                            <div className="icon-box">
                              <i className="fa fa-check-square-o ttm-textcolor-skincolor" />
                            </div>
                            <div className="icon-content">
                              <h3>Furniture That Fits Perfectly</h3>
                              <p>Designed for your space and lifestyle</p>
                            </div>
                          </div>

                          <ul className="ttm-list ttm-list-style-icon ttm-list-icon-color-skincolor style2">
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Custom sofas, beds, wardrobes, and cabinets
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Space-saving and smart storage solutions
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Strong and durable materials
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Modern, classic, and functional designs
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Suitable for homes and offices
                              </span>
                            </li>
                          </ul>
                        </div>

                        <div className="col-md-6">
                          <div className="ttm_single_image-wrapper res-767-pt-30">
                            <img
                              width={385}
                              height={224}
                              className="img-fluid rounded-1"
                              src="/assets/images/projects/ad97826e64.jpg"
                              alt="Furniture installation"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-25">
                      <div className="row">
                        <div className="col-md-6">
                          <div className="ttm_single_image-wrapper res-767-pb-30">
                            <img
                              width={385}
                              height={224}
                              className="img-fluid rounded-1"
                              src="/assets/images/projects/14d2e69c72.jpg"
                              alt="Furniture interior"
                            />
                          </div>
                        </div>

                        <div className="col-md-6">
                          <div className="text-content">
                            <div className="icon-box">
                              <i className="fa fa-check-square-o ttm-textcolor-skincolor" />
                            </div>
                            <div className="icon-content">
                              <h3>Comfort & Durability</h3>
                              <p>Furniture built for everyday use</p>
                            </div>
                          </div>

                          <ul className="ttm-list ttm-list-style-icon ttm-list-icon-color-skincolor style2">
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Comfortable and ergonomic designs
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Long-lasting build quality
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Premium finishes and materials
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Easy maintenance and cleaning
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Professional measurement and fitting
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>

                  </div>
                </article>
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Furniture;
