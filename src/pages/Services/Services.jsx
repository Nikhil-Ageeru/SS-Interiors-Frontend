import { Link } from "react-router-dom"

const Services = () => {
  return (
    <>
  <div className="ttm-page-title-row">
    <div className="ttm-page-title-row-inner">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-12">
            <div className="page-title-heading">
              <h2 className="title">Services</h2>
            </div>
            <div className="breadcrumb-wrapper">
              <div className="container">
                <div className="breadcrumb-wrapper-inner">
                  <span>
                    <Link
                      title=""
                      to="/"
                      className="home"
                    >
                      <i className="themifyicon ti-home" />
                      &nbsp;&nbsp;Home
                    </Link>
                  </span>
                  <span className="ttm-bread-sep">&nbsp; / &nbsp;</span>
                  <span>Services 2</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div className="site-main">
    {/*services-section end*/}
    <section className="ttm-row services-section ttm-bgcolor-grey pt-90 bg-img1 clearfix">
      <div className="container">
        {/* row */}
        <div className="row">
          <div className="col-lg-9 col-md-9 col-sm-10 m-auto">
            {/*section-title*/}
            <div className="section-title title-style-center_text">
              <div className="title-header">
                <h3>Services we do</h3>
                <h2 className="title">
                  Company providing the best design services
                </h2>
              </div>
            </div>
            {/*section-title end*/}
          </div>
        </div>
        {/* row end*/}
        <div className="row">
          <div className="col-lg-4 col-md-4 col-sm-6">
            {/* featured-imagebox-portfolio */}
            <div className="featured-imagebox featured-imagebox-portfolio style2">
              {/* featured-thumbnail */}
              <div className="featured-thumbnail">
                <a href="#">
                  <img
                    width={740}
                    height={576}
                    className="img-fluid"
                    src="/assets/images/portfolio/portfolio-01-740x576.jpg"
                    alt="image"
                  />
                </a>
              </div>
              {/* featured-thumbnail end*/}
              <div className="featured-content">
                <div className="featured-icon">
                  <div className="ttm-icon ttm-icon_element-onlytxt ttm-icon_element-color-skincolor ttm-icon_element-size-lg">
                    <i className="flaticon flaticon-workspace" />
                  </div>
                </div>
                <div className="featured-title">
                  <h3>
                    <Link to="/services/architecture">Architecture</Link>
                  </h3>
                </div>
                <div className="featured-desc">
                  <p>
                    We develop the full cycle of project documentation &amp;
                    full details. Our clients satisfaction is most
                  </p>
                </div>
              </div>
            </div>
            {/* featured-imagebox-portfolio end*/}
          </div>
          <div className="col-lg-4 col-md-4 col-sm-6">
            {/* featured-imagebox-portfolio */}
            <div className="featured-imagebox featured-imagebox-portfolio style2 active">
              {/* featured-thumbnail */}
              <div className="featured-thumbnail">
                <a href="#">
                  <img
                    width={740}
                    height={576}
                    className="img-fluid"
                    src="/assets/images/portfolio/portfolio-03-740x576.jpg"
                    alt="image"
                  />
                </a>
              </div>
              {/* featured-thumbnail end*/}
              <div className="featured-content">
                <div className="featured-icon">
                  <div className="ttm-icon ttm-icon_element-onlytxt ttm-icon_element-color-skincolor ttm-icon_element-size-lg">
                    <i className="flaticon flaticon-staircase" />
                  </div>
                </div>
                <div className="featured-title">
                  <h3>
                    <Link to="/services/interior-work">Interior Work</Link>
                  </h3>
                </div>
                <div className="featured-desc">
                  <p>
                    We will take care of the interior designs, build &amp;
                    management of all kind of living projects
                  </p>
                </div>
              </div>
            </div>
            {/* featured-imagebox-portfolio end*/}
          </div>
          <div className="col-lg-4 col-md-4 col-sm-6">
            {/* featured-imagebox-portfolio */}
            <div className="featured-imagebox featured-imagebox-portfolio style2">
              {/* featured-thumbnail */}
              <div className="featured-thumbnail">
                <a href="#">
                  <img
                    width={740}
                    height={576}
                    className="img-fluid"
                    src="/assets/images/portfolio/portfolio-06-740x576.jpg"
                    alt="image"
                  />
                </a>
              </div>
              {/* featured-thumbnail end*/}
              <div className="featured-content">
                <div className="featured-icon">
                  <div className="ttm-icon ttm-icon_element-onlytxt ttm-icon_element-color-skincolor ttm-icon_element-size-lg">
                    <i className="flaticon flaticon-interior-design" />
                  </div>
                </div>
                <div className="featured-title">
                  <h3>
                    <Link to="/services/retail-designs">Retail Designs</Link>
                  </h3>
                </div>
                <div className="featured-desc">
                  <p>
                    We develop the full cycle of project documentation &amp;
                    full details. Our clients satisfaction is most
                  </p>
                </div>
              </div>
            </div>
            {/* featured-imagebox-portfolio end*/}
          </div>
          <div className="col-lg-4 col-md-4 col-sm-6">
            {/*featured-icon-box*/}
            <div className="featured-imagebox featured-imagebox-portfolio style2">
              {/* featured-thumbnail */}
              <div className="featured-thumbnail">
                <a href="#">
                  <img
                    width={740}
                    height={576}
                    className="img-fluid"
                    src="/assets/images/portfolio/portfolio-04-740x576.jpg"
                    alt="image"
                  />
                </a>
              </div>
              {/* featured-thumbnail end*/}
              <div className="featured-content">
                <div className="featured-icon">
                  <div className="ttm-icon ttm-icon_element-onlytxt ttm-icon_element-color-skincolor ttm-icon_element-size-lg">
                    <i className="flaticon flaticon-stairs" />
                  </div>
                </div>
                <div className="featured-title">
                  <h3>
                    <Link to="/services/layout" tabIndex={0}>
                      2D/3D Layouts
                    </Link>
                  </h3>
                </div>
                <div className="featured-desc">
                  <p>
                    We offer professional online 2D and 3D interior designing
                    which will help you visualize
                  </p>
                </div>
              </div>
            </div>
            {/* featured-icon-box end*/}
          </div>
          <div className="col-lg-4 col-md-4 col-sm-6">
            {/* featured-imagebox-portfolio */}
            <div className="featured-imagebox featured-imagebox-portfolio style2">
              {/* featured-thumbnail */}
              <div className="featured-thumbnail">
                <a href="#">
                  <img
                    width={740}
                    height={576}
                    className="img-fluid"
                    src="/assets/images/portfolio/portfolio-02-740x576.jpg"
                    alt="image"
                  />
                </a>
              </div>
              {/* featured-thumbnail end*/}
              <div className="featured-content">
                <div className="featured-icon">
                  <div className="ttm-icon ttm-icon_element-onlytxt ttm-icon_element-color-skincolor ttm-icon_element-size-lg">
                    <i className="flaticon flaticon-apartment" />
                  </div>
                </div>
                <div className="featured-title">
                  <h3>
                    <Link to="/services/inter-design">Inter Design</Link>
                  </h3>
                </div>
                <div className="featured-desc">
                  <p>
                    Iterative approaches to corporate strategy foster
                    collaborative thinking to further proposition.
                  </p>
                </div>
              </div>
            </div>
            {/* featured-imagebox-portfolio end*/}
          </div>
          <div className="col-lg-4 col-md-4 col-sm-6">
            {/* featured-imagebox-portfolio */}
            <div className="featured-imagebox featured-imagebox-portfolio style2">
              {/* featured-thumbnail */}
              <div className="featured-thumbnail">
                <a href="#">
                  <img
                    width={740}
                    height={576}
                    className="img-fluid"
                    src="/assets/images/portfolio/portfolio-05-740x576.jpg"
                    alt="image"
                  />
                </a>
              </div>
              {/* featured-thumbnail end*/}
              <div className="featured-content">
                <div className="featured-icon">
                  <div className="ttm-icon ttm-icon_element-onlytxt ttm-icon_element-color-skincolor ttm-icon_element-size-lg">
                    <i className="flaticon flaticon-decorating" />
                  </div>
                </div>
                <div className="featured-title">
                  <h3>
                    <Link to="/services/decoration-art">Decoration art</Link>
                  </h3>
                </div>
                <div className="featured-desc">
                  <p>
                    There are many lorram variations of passages of available
                    but the majority have simply free text.
                  </p>
                </div>
              </div>
            </div>
            {/* featured-imagebox-portfolio end*/}
          </div>
        </div>
        {/* row end */}
      </div>
    </section>
    {/*services-section end*/}
  </div>
</>

  )
}

export default Services
