import React from 'react'
import ServicesContact from './ServicesContact'
import ServicesMenu from './ServicesMenu'
import SideGallary from './SideGallary'
import Breadcrumb from '../../components/Breadcrumb'

const Lighting = () => {
  return (
    <>
      <Breadcrumb title="Lighting Design" />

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
                  <h2>Lighting Design for Comfort and Style</h2>

                  <div className="ttm-service-featured-wrapper ttm-featured-wrapper">
                    <div className="ttm_single_image-wrapper pt-20 mb-20 res-991-mb-30">
                      <img
                        width={799}
                        height={350}
                        className="img-fluid rounded-1"
                        src="/assets/images/projects/add1f348be.jpg"
                        alt="Interior lighting design"
                      />
                    </div>
                  </div>

                  <div className="ttm-service-classic-content">
                    <p>
                      Lighting plays a major role in how your home or office
                      looks and feels. The right lighting can make a space feel
                      warm, modern, and comfortable while also improving
                      visibility and functionality.
                    </p>

                    <p>
                      We provide complete lighting solutions, from ambient and
                      task lighting to decorative fixtures. Our team helps you
                      choose lights that match your interior design and daily
                      needs.
                    </p>

                    <div className="pt-10">
                      <div className="row">
                        <div className="col-md-6">
                          <div className="text-content">
                            <div className="icon-box">
                              <i className="fa fa-check-square-o ttm-textcolor-skincolor" />
                            </div>
                            <div className="icon-content">
                              <h3>Smart Lighting Solutions</h3>
                              <p>Designed for comfort and efficiency</p>
                            </div>
                          </div>

                          <ul className="ttm-list ttm-list-style-icon ttm-list-icon-color-skincolor style2">
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Ambient, task, and decorative lighting
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Modern ceiling and wall light options
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Energy-efficient lighting solutions
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Suitable for homes, offices, and shops
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Professional wiring and installation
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
                              src="/assets/images/projects/1dc3d5d3d9.jpg"
                              alt="Lighting installation"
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
                              src="/assets/images/projects/3d17ad0b57.jpg"
                              alt="Room lighting design"
                            />
                          </div>
                        </div>

                        <div className="col-md-6">
                          <div className="text-content">
                            <div className="icon-box">
                              <i className="fa fa-check-square-o ttm-textcolor-skincolor" />
                            </div>
                            <div className="icon-content">
                              <h3>Better Mood & Ambiance</h3>
                              <p>Lighting that enhances every space</p>
                            </div>
                          </div>

                          <ul className="ttm-list ttm-list-style-icon ttm-list-icon-color-skincolor style2">
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Warm and comfortable lighting tones
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Highlights décor and focal areas
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Improves visibility and safety
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Modern fixtures for a premium look
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Clean and professional finishing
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

export default Lighting;
