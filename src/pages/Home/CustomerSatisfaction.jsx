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
            <img
              src="/assets/images/bg-image/oiughrieugr.jpeg"
              className="ttm-equal-height-image"
              alt="Interior design team at work"
            />
          </div>

          <div className="col-lg-7">
            <div className="ttm-bg ttm-col-bgcolor-yes ttm-bgcolor-darkgrey ttm-right-span spacing-4 mt-lg-0">
              <div className="ttm-col-wrapper-bg-layer ttm-bg-layer" />
              <div className="layer-content">

                <div className="section-title">
                  <div className="title-header">
                    <h3>Why Clients Trust Us</h3>
                    <h2 className="title">Designs That Feel Right, From Day One</h2>
                  </div>
                  <div className="title-desc">
                    <p>
                      We understand that interior work can feel confusing at first.
                      That’s why we guide our customers step by step — from choosing
                      materials to final setup — making the process simple, clear,
                      and stress-free. Our goal is to create spaces you truly enjoy
                      living in every day.
                    </p>
                  </div>
                </div>

                <div className="pt-20 res-991-pt-0">
                  <div className="row ttm-vertical_sep">

                    <div className="col-lg-6">
                      <div className="featured-icon-box icon-align-top-content style5">
                        <div className="featured-icon">
                          <div className="ttm-icon ttm-icon_element-onlytxt ttm-icon_element-color-skincolor ttm-icon_element-size-lg">
                            <i className="flaticon flaticon-teamwork" />
                          </div>
                        </div>
                        <div className="featured-content">
                          <div className="featured-title">
                            <h3>Friendly Design Support</h3>
                          </div>
                          <div className="featured-desc">
                            <p>
                              We listen to your ideas, understand your needs, and
                              suggest designs that suit your home and budget.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="col-lg-6">
                      <div className="featured-icon-box icon-align-top-content style5 pl-10 res-1199-pl-0">
                        <div className="featured-icon">
                          <div className="ttm-icon ttm-icon_element-onlytxt ttm-icon_element-color-skincolor ttm-icon_element-size-lg">
                            <i className="flaticon flaticon-maintenance" />
                          </div>
                        </div>
                        <div className="featured-content">
                          <div className="featured-title">
                            <h3>Quality Work </h3>
                          </div>
                          <div className="featured-desc">
                            <p>
                              From materials to finishing, we focus on durability,
                              neat work, and long-lasting results.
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
                        alt="Customer ratings"
                        width={98}
                        height={14}
                      />
                    </div>
                    <div className="col-lg-9 col-md-10 col-sm-12 pb-3 pb-lg-4">
                      <p className="ml_20 res-767-ml-0 res-767-pt-10 mb-0">
                        <span className="ttm-underline-strong">
                          <strong>High customer satisfaction</strong>
                        </span>{" "}
                        from homeowners who appreciate our clear communication,
                        honest pricing, and on-time project completion.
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
  )
}

export default CustomerSatisfaction
