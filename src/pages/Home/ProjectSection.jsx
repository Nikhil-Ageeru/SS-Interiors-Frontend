const ProjectSection = () => {
  return (
    <section className="ttm-row grid-section clearfix pt-lg-3 ">
      <div className="container">
        <div className="row">
          <div className=" col-md-12 col-sm-12 m-auto">
            <div className="section-title title-style-center_text">
              <div className="title-header">
                <h3>Our Recent Work</h3>
                <h2 className="title">Projects That Made Our Clients Happy</h2>
              </div>
            </div>
          </div>

          {/* Project 1 */}
          <div className="ttm-box-col-wrapper col-lg-4 col-md-6 col-sm-6">
            <div className="featured-imagebox featured-imagebox-portfolio style3">
              <div className="featured-thumbnail">
                <img
                  width={610}
                  height={750}
                  className="img-fluid rounded-1"
                  src="/assets/images/portfolio/office.jpeg"
                  alt="Office interior project"
                />
              </div>
              <div className="featured-content-inner">
                <div className="featured-content">
                  <div className="featured-title">
                    <h3><a href="project-single.html">Modern Office Space</a></h3>
                  </div>
                  <div className="featured-desc">
                    <p>
                      A functional and clean office setup designed for better focus,
                      comfort, and a professional look for daily work.
                    </p>
                    <small className="text-white-50">Client: Ramesh Reddy – Hyderabad</small>
                  </div>
                </div>
                <div className="ttm-footer">
                  <a className="ttm-btn btn-inline ttm-btn-size-md ttm-icon-btn-right ttm-btn-color-dark" href="project-single.html">
                    View Details <i className="ti ti-plus" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Project 2 */}
          <div className="ttm-box-col-wrapper col-lg-4 col-md-6 col-sm-6">
            <div className="featured-imagebox featured-imagebox-portfolio style3">
              <div className="featured-thumbnail">
                <img
                  width={610}
                  height={750}
                  className="img-fluid rounded-1"
                  src="/assets/images/portfolio/bedroom-setup.jpeg"
                  alt="Bedroom lighting and wallpaper"
                />
              </div>
              <div className="featured-content-inner">
                <div className="featured-content">
                  <div className="featured-title">
                    <h3><a href="project-single.html">Bedroom Lighting & Wallpapers</a></h3>
                  </div>
                  <div className="featured-desc">
                    <p>
                      Soft lighting and stylish wallpaper were used to create a calm,
                      cozy bedroom that feels relaxing and modern.
                    </p>
                    <small className="text-white-50">Client: Lakshmi Priya – Mahbubnagar</small>
                  </div>
                </div>
                <div className="ttm-footer">
                  <a className="ttm-btn btn-inline ttm-btn-size-md ttm-icon-btn-right ttm-btn-color-dark" href="project-single.html">
                    View Details <i className="ti ti-plus" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Project 3 */}
          <div className="ttm-box-col-wrapper col-lg-4 col-md-6 col-sm-6">
            <div className="featured-imagebox featured-imagebox-portfolio style3">
              <div className="featured-thumbnail">
                <img
                  width={610}
                  height={750}
                  className="img-fluid rounded-1"
                  src="/assets/images/portfolio/window-blinds.jpeg"
                  alt="Home window blinds project"
                />
              </div>
              <div className="featured-content-inner">
                <div className="featured-content">
                  <div className="featured-title">
                    <h3><a href="project-single.html">Home Window Blinds Setup</a></h3>
                  </div>
                  <div className="featured-desc">
                    <p>
                      Elegant window blinds installed to improve privacy, control
                      sunlight, and enhance the overall interior look.
                    </p>
                    <small className="text-white-50">Client: Srinivas Rao – Jadcherla</small>
                  </div>
                </div>
                <div className="ttm-footer">
                  <a className="ttm-btn btn-inline ttm-btn-size-md ttm-icon-btn-right ttm-btn-color-dark" href="project-single.html">
                    View Details <i className="ti ti-plus" />
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="row pb-lg-5">
          <div className="col-lg-12 text-center">
            <a
              className="ttm-btn ttm-btn-size-md ttm-btn-shape-squar ttm-btn-style-border ttm-icon-btn-right ttm-btn-color-darkgrey mt-35 res-991-mt-20"
              href="contact.html"
            >
              Get a Free Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProjectSection;
