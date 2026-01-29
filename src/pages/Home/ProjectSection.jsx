
const ProjectSection = () => {
  return (
    <section className="ttm-row grid-section clearfix pt-lg-3 ">
      <div className="container">
        <div className="row">
          <div className=" col-md-12 col-sm-12 m-auto">
            {/*section-title*/}
            <div className="section-title title-style-center_text">
              <div className="title-header">
                <h3>Our Best Projects</h3>
                <h2 className="title">Our Featured Projects</h2>
              </div>
            </div>
            {/*section-title end*/}
          </div>

          <div className="ttm-box-col-wrapper col-lg-4 col-md-6 col-sm-6">
            {/* featured-imagebox-portfolio */}
            <div className="featured-imagebox featured-imagebox-portfolio style3">
              {/* featured-thumbnail */}
              <div className="featured-thumbnail">
                <img
                  width={610}
                  height={750}
                  className="img-fluid"
                  src="/assets/images/portfolio/portfolio-01-610x750.jpg"
                  alt="image"
                />
              </div>
              {/* featured-thumbnail end*/}
              <div className="featured-content-inner">
                <div className="featured-content">
                  <div className="featured-title">
                    <h3>
                      <a href="project-single.html">Modern Kitchen</a>
                    </h3>
                  </div>
                  <div className="featured-desc">
                    <p>
                      The style of the interior was defined as modern in light
                      colors. Main materials used in project are wallpaper etc.
                    </p>
                  </div>
                </div>
                <div className="ttm-footer">
                  <a
                    className="ttm-btn btn-inline ttm-btn-size-md ttm-icon-btn-right ttm-btn-color-dark"
                    href="project-single.html"
                  >
                    Read More
                    <i className="ti ti-plus" />
                  </a>
                </div>
              </div>
            </div>
            {/* featured-imagebox-portfolio end*/}
          </div>
          <div className="ttm-box-col-wrapper col-lg-4 col-md-6 col-sm-6">
            {/* featured-imagebox-portfolio */}
            <div className="featured-imagebox featured-imagebox-portfolio style3">
              {/* featured-thumbnail */}
              <div className="featured-thumbnail">
                <img
                  width={610}
                  height={750}
                  className="img-fluid"
                  src="/assets/images/portfolio/portfolio-02-610x750.jpg"
                  alt="image"
                />
              </div>
              {/* featured-thumbnail end*/}
              <div className="featured-content-inner">
                <div className="featured-content">
                  <div className="featured-title">
                    <h3>
                      <a href="project-single.html">Interior Work</a>
                    </h3>
                  </div>
                  <div className="featured-desc">
                    <p>
                      The entire interior is the beginning of the history of the
                      house, such as colors, lighting, and materials.
                    </p>
                  </div>
                </div>
                <div className="ttm-footer">
                  <a
                    className="ttm-btn btn-inline ttm-btn-size-md ttm-icon-btn-right ttm-btn-color-dark"
                    href="project-single.html"
                  >
                    Read More
                    <i className="ti ti-plus" />
                  </a>
                </div>
              </div>
            </div>
            {/* featured-imagebox-portfolio end*/}
          </div>
          <div className="ttm-box-col-wrapper col-lg-4 col-md-6 col-sm-6">
            {/* featured-imagebox-portfolio */}
            <div className="featured-imagebox featured-imagebox-portfolio style3">
              {/* featured-thumbnail */}
              <div className="featured-thumbnail">
                <img
                  width={610}
                  height={750}
                  className="img-fluid"
                  src="/assets/images/portfolio/portfolio-03-610x750.jpg"
                  alt="image"
                />
              </div>
              {/* featured-thumbnail end*/}
              <div className="featured-content-inner">
                <div className="featured-content">
                  <div className="featured-title">
                    <h3>
                      <a href="project-single.html">Prestige Villa</a>
                    </h3>
                  </div>
                  <div className="featured-desc">
                    <p>
                      Prestige villa exterior design thought and decided that in
                      such a case it would be wise to use porcelain stoneware.
                    </p>
                  </div>
                </div>
                <div className="ttm-footer">
                  <a
                    className="ttm-btn btn-inline ttm-btn-size-md ttm-icon-btn-right ttm-btn-color-dark"
                    href="project-single.html"
                  >
                    Read More
                    <i className="ti ti-plus" />
                  </a>
                </div>
              </div>
            </div>
            {/* featured-imagebox-portfolio end*/}
          </div>
        </div>
        <div className="row pb-lg-5">
          <div className="col-lg-12 text-center">
            <a
              className="ttm-btn ttm-btn-size-md ttm-btn-shape-squar ttm-btn-style-border ttm-icon-btn-right ttm-btn-color-darkgrey mt-35 res-991-mt-20"
              href="contact.html"
            >
              Get A Quote
            </a>
          </div>
        </div>
      </div>
    </section>

  )
}

export default ProjectSection
