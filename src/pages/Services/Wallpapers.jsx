import React from 'react'
import ServicesContact from './ServicesContact'
import ServicesMenu from './ServicesMenu'
import SideGallary from './SideGallary'
import Breadcrumb from '../../components/Breadcrumb'

const Wallpapers = () => {
  return (
    <>
      <Breadcrumb title="Designer Wallpapers" />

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
                  <h2>Designer Wallpapers for Stylish Interiors</h2>

                  <div className="ttm-service-featured-wrapper ttm-featured-wrapper">
                    <div className="ttm_single_image-wrapper pt-20 mb-20 res-991-mb-30">
                      <img
                        width={799}
                        height={350}
                        className="img-fluid rounded-1"
                        src="/assets/images/projects/9b0a703e45.jpg"
                        alt="Designer wallpapers"
                      />
                    </div>
                  </div>

                  <div className="ttm-service-classic-content">
                    <p>
                      Designer wallpapers are a simple and effective way to
                      transform any wall into a stylish focal point. With the
                      right colors, textures, and patterns, wallpapers can add
                      depth, warmth, and personality to your interiors.
                    </p>

                    <p>
                      We offer a wide range of modern, classic, and custom
                      wallpaper designs suitable for bedrooms, living rooms,
                      offices, and commercial spaces. Our team helps you choose
                      the perfect design that matches your theme and budget.
                    </p>

                    <div className="pt-10">
                      <div className="row">
                        <div className="col-md-6">
                          <div className="text-content">
                            <div className="icon-box">
                              <i className="fa fa-check-square-o ttm-textcolor-skincolor" />
                            </div>
                            <div className="icon-content">
                              <h3>Elegant Wall Designs</h3>
                              <p>Patterns that enhance your interiors</p>
                            </div>
                          </div>

                          <ul className="ttm-list ttm-list-style-icon ttm-list-icon-color-skincolor style2">
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Wide range of modern and classic patterns
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Textured, printed, and 3D wallpaper options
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
                                Durable and easy-to-maintain materials
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Professional measurement and installation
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
                              src="/assets/images/projects/3cb511b87f.jpg"
                              alt="Wallpaper installation"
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
                              src="/assets/images/projects/02e9c5c124.jpg"
                              alt="Wallpaper interior"
                            />
                          </div>
                        </div>

                        <div className="col-md-6">
                          <div className="text-content">
                            <div className="icon-box">
                              <i className="fa fa-check-square-o ttm-textcolor-skincolor" />
                            </div>
                            <div className="icon-content">
                              <h3>Quick Room Transformation</h3>
                              <p>A fresh new look without major renovation</p>
                            </div>
                          </div>

                          <ul className="ttm-list ttm-list-style-icon ttm-list-icon-color-skincolor style2">
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Instantly improves wall appearance
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Adds depth, texture, and style
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Long-lasting and fade-resistant options
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Easy cleaning and maintenance
                              </span>
                            </li>
                            <li>
                              <i className="flaticon-work-done ttm-textcolor-skincolor" />
                              <span className="ttm-list-li-content">
                                Professional finishing for neat results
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

export default Wallpapers;
