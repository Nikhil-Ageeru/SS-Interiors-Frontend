import React from 'react'

const CustomerSatisfaction = () => {
  return (
    <section className="ttm-row broken-section mt_80 mb-80 res-991-mb-0 res-991-mt-0 bg-layer-equal-height clearfix">
          <div className="container">
            <div className="row">
              <div className="col-lg-5">
                <div className="col-bg-img-two ttm-bg ttm-col-bgimage-yes ttm-left-span z-index-2">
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
              <div className="col-lg-7">
                {/* col-img-img-two */}
                <div className="ttm-bg ttm-col-bgcolor-yes ttm-bgcolor-darkgrey ttm-right-span spacing-4 mt-lg-0">
                  <div className="ttm-col-wrapper-bg-layer ttm-bg-layer" />
                  <div className="layer-content">
                    {/* section title */}
                    <div className="section-title">
                      <div className="title-header">
                        <h3>About Interior</h3>
                        <h2 className="title">Strategy - Led Interior Design</h2>
                      </div>
                      <div className="title-desc">
                        <p>
                          We work to ensure people’s comfort at their home, and to
                          provide the best and the fastest help at fair prices. We
                          stand for quality, safety and cred
                        </p>
                      </div>
                    </div>
                    {/* section title end */}
                    <div className="pt-20 res-991-pt-0">
                      <div className="row ttm-vertical_sep">
                        <div className="col-lg-6">
                          <div className="featured-icon-box icon-align-top-content style5">
                            <div className="featured-icon">
                              <div className="ttm-icon ttm-icon_element-onlytxt ttm-icon_element-color-skincolor ttm-icon_element-size-lg">
                                <i className="flaticon flaticon-apartment" />
                              </div>
                            </div>
                            <div className="featured-content">
                              <div className="featured-title">
                                <h3>Modern living quarter</h3>
                              </div>
                              <div className="featured-desc">
                                <p>
                                  Iterative approaches to the corporate strategy
                                  foster collaborative
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="featured-icon-box icon-align-top-content style5 pl-10 res-1199-pl-0">
                            <div className="featured-icon">
                              <div className="ttm-icon ttm-icon_element-onlytxt ttm-icon_element-color-skincolor ttm-icon_element-size-lg">
                                <i className="flaticon flaticon-staircase" />
                              </div>
                            </div>
                            <div className="featured-content">
                              <div className="featured-title">
                                <h3>Interior Inter Art Design</h3>
                              </div>
                              <div className="featured-desc">
                                <p>
                                  We develop the full cycle of project documentation
                                  and full details.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="pt-35 res-991-pt-10">
                      <div className="row">
                        <div className="col-lg-3 col-md-2 col-sm-12">
                          <img
                            className="img-fluid"
                            src="/assets/images/star1.png"
                            alt="images"
                            width={98}
                            height={14}
                          />
                        </div>
                        <div className="col-lg-9 col-md-10 col-sm-12 pb-3 pb-lg-4">
                          <p className="ml_20 res-767-ml-0 res-767-pt-10 mb-0">
                            <span className="ttm-underline-strong">
                              <strong>99.9% Customer satisfaction&nbsp;</strong>
                            </span>{" "}
                            based on 750+ reviews and 20,000 Objective Resource
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* col-img-bg-img-two end*/}
              </div>
            </div>
            {/* row end */}
          </div>
        </section>
  )
}

export default CustomerSatisfaction
