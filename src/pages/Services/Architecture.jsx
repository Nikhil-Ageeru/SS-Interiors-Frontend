import React from 'react'
import ServicesContact from './ServicesContact'
import ServicesMenu from './ServicesMenu'
import SideGallary from './SideGallary'
import Breadcrumb from '../../components/Breadcrumb'

const Architecture = () => {
  return (
    <>
      <Breadcrumb title="Curtains & Window Blinds" />

      <div className="site-main">
        {/* sidebar */}
        <div className="ttm-row sidebar ttm-sidebar-left ttm-bgcolor-white clearfix">
          <div className="container">
            {/* row */}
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
                  <h2>Creative Solutions By Our Professional Designers</h2>
                  {/* service-featured-wrapper */}
                  <div className="ttm-service-featured-wrapper ttm-featured-wrapper">
                    <div className="ttm_single_image-wrapper pt-20 mb-20 res-991-mb-30">
                      <img
                        width={799}
                        height={350}
                        className="img-fluid"
                        src="/assets/images/single-img-09.png"
                        alt="project-9"
                      />
                    </div>
                  </div>
                  {/* service-featured-wrapper end */}
                  {/* ttm-service-classic-content */}
                  <div className="ttm-service-classic-content">
                    <p>
                      <span className="ttm-textcolor-skincolor">Since 1999,</span>{" "}
                      we have been providing great flooring solutions and customer
                      service for homeowners and commercial clients. among flooring
                      materials, none is more elegant and luxurious than natural
                      stone. Give your consent, we design a{" "}
                      <strong>perfect bend choose</strong> the style, we complete
                      with our file.
                    </p>
                    <p>
                      A wonderful{" "}
                      <u>
                        <a className="ttm-textcolor-skincolor" href="#">
                          serenity has taken
                        </a>
                      </u>{" "}
                      &nbsp;possession of my entire soul, like these sweet mornings
                      of spring which I enjoy with my whole heart and its very
                      blessed.
                    </p>
                    <div className="pt-10">
                      <div className="row">
                        <div className="col-md-6">
                          <div className="text-content">
                            <div className="icon-box">
                              <i className="fa fa-check-square-o ttm-textcolor-skincolor" />
                            </div>
                            <div className="icon-content">
                              <h3>Use of Interior</h3>
                              <p>Giving your home a new style every style</p>
                            </div>
                          </div>
                          <ul className="ttm-list ttm-list-style-icon ttm-list-icon-color-skincolor style2">
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                We provide high quality design services.
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Project on time and Latest Design.
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Scientific Skills For getting a better result.
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Renovations Benefit of Service
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                We are confident about our projects.
                              </span>
                            </li>
                          </ul>
                        </div>
                        <div className="col-md-6">
                          <div className="ttm_single_image-wrapper res-767-pt-30">
                            <img
                              width={385}
                              height={224}
                              className="img-fluid"
                              src="/assets/images/single-img-10.png"
                              alt="single_image-10"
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
                              className="img-fluid"
                              src="/assets/images/single-img-11.png"
                              alt="single_image-11"
                            />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="text-content">
                            <div className="icon-box">
                              <i className="fa fa-check-square-o ttm-textcolor-skincolor" />
                            </div>
                            <div className="icon-content">
                              <h3>Make An Art</h3>
                              <p>Giving your home a new style every style</p>
                            </div>
                          </div>
                          <ul className="ttm-list ttm-list-style-icon ttm-list-icon-color-skincolor style2">
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                We provide high quality design services.
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Project on time and Latest Design.
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Scientific Skills For getting a better result.
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Renovations Benefit of Service
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                We are confident about our projects.
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/*row end*/}
                  </div>
                  {/* ttm-service-classic-content end */}
                </article>
              </div>
            </div>
            {/* row end */}
          </div>
        </div>
        {/* sidebar end */}
      </div>
    </>

  )
}

export default Architecture
