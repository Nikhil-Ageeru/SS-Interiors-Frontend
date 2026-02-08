import React from 'react'
import ServicesContact from './ServicesContact'
import ServicesMenu from './ServicesMenu'
import SideGallary from './SideGallary'
import Breadcrumb from '../../components/Breadcrumb'

const CurtainsBlinds = () => {
  return (
    <>
      <Breadcrumb title="Curtains & Window Blinds" />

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
                  <h2>Stylish Curtains & Blinds for Modern Homes</h2>

                  <div className="ttm-service-featured-wrapper ttm-featured-wrapper">
                    <div className="ttm_single_image-wrapper pt-20 mb-20 res-991-mb-30">
                      <img
                        width={799}
                        height={350}
                        className="img-fluid rounded-1"
                        src="/assets/images/projects/curtains-and-window-blinds.jpg"
                        alt="Curtains and window blinds"
                      />
                    </div>
                  </div>

                  <div className="ttm-service-classic-content">
                    <p>
                      Curtains and window blinds are one of the easiest ways to
                      transform the look and feel of any room. They not only add
                      style but also help control sunlight, privacy, and comfort
                      inside your home or office.
                    </p>

                    <p>
                      We help you choose the right fabrics, colors, and designs
                      that match your interiors. From simple and elegant curtains
                      to modern blinds, we provide solutions that suit your taste
                      and budget.
                    </p>

                    <div className="pt-10">
                      <div className="row">
                        <div className="col-md-6">
                          <div className="text-content">
                            <div className="icon-box">
                              <i className="fa fa-check-square-o ttm-textcolor-skincolor" />
                            </div>
                            <div className="icon-content">
                              <h3>Perfect Window Solutions</h3>
                              <p>Designs that match your room and lifestyle</p>
                            </div>
                          </div>

                          <ul className="ttm-list ttm-list-style-icon ttm-list-icon-color-skincolor style2">
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Wide range of curtain fabrics and patterns
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Modern blinds for light and privacy control
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Custom sizes to fit any window
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Durable materials and neat installation
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Suitable for homes, offices, and shops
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
                              src="/assets/images/projects/a15e8eab80.jpg"
                              alt="Curtain installation"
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
                              src="/assets/images/projects/78f90864bb.jpg"
                              alt="Window blinds design"
                            />
                          </div>
                        </div>

                        <div className="col-md-6">
                          <div className="text-content">
                            <div className="icon-box">
                              <i className="fa fa-check-square-o ttm-textcolor-skincolor" />
                            </div>
                            <div className="icon-content">
                              <h3>Comfort & Privacy</h3>
                              <p>Better light control for every room</p>
                            </div>
                          </div>

                          <ul className="ttm-list ttm-list-style-icon ttm-list-icon-color-skincolor style2">
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Blocks excess sunlight and heat
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Improves room comfort and ambiance
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Easy to maintain and long-lasting
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Modern styles for every interior theme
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

export default CurtainsBlinds;
