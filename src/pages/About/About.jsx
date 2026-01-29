import { Link } from 'react-router-dom'

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ServicesSection from '../Home/ServicesSection';



const About = () => {
  return (
    <>
      <div className="ttm-page-title-row">
        <div className="ttm-page-title-row-inner">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-12">
                <div className="page-title-heading">
                  <h2 className="title">About Us</h2>
                </div>
                <div className="breadcrumb-wrapper">
                  <div className="container">
                    <div className="breadcrumb-wrapper-inner">
                      <span>
                        <Link
                          title="Go to SS Interiors and Decors."
                          to="/"
                          className="home"
                        >
                          <i className="themifyicon ti-home" />
                          &nbsp;&nbsp;Home
                        </Link>
                      </span>
                      <span className="ttm-bread-sep">&nbsp; / &nbsp;</span>
                      <span>About us 1</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="site-main">
        {/*welcome-section*/}
        <section className="ttm-row welcome-section clearfix">
          <div className="container">
            <div className="row">
              <div className="col-lg-7 col-md-8">
                <div className="d-flex">
                  <div className="col">
                    {/* ttm_single_image-wrapper */}
                    <div className="ttm_single_image-wrapper pt-50">
                      <img
                        width={320}
                        height={500}
                        className="img-fluid"
                        src="/assets/images/single-img-05.png"
                        alt="single_02"
                      />
                    </div>
                  </div>
                  <div className="col">
                    {/* ttm_single_image-wrapper */}
                    <div className="ttm_single_image-wrapper">
                      <img
                        width={320}
                        height={500}
                        className="img-fluid"
                        src="/assets/images/single-img-06.png"
                        alt="single_03"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-5 col-md-12">
                <div className="pt-40 res-991-pt-0 res-991-mt-45">
                  {/* section title */}
                  <div className="section-title">
                    <div className="title-heade">
                      <h3>About Us</h3>
                      <h2 className="title">
                        Partner in Transforming Spaces with  Comfort
                      </h2>
                    </div>
                  </div>
                  {/* section title end */}
                  <div className="pb-15 res-991-pb-0">
                    <p>
                      We provide quality interior products and installation services in Jadcharla and nearby areas. We help homeowners and small businesses improve their spaces with modern, durable, and good-looking interior solutions. Our focus is simple — good materials, neat work, and honest service at reasonable prices.
                    </p>
                  </div>
                  <div className="row">
                    <div className="col-md-6">
                      <ul className="ttm-list ttm-list-style-icon">
                        <li>
                          <i className="ti ti-check" />
                          <span className="ttm-list-li-content">
                            Clear pricing

                          </span>
                        </li>
                        <li>
                          <i className="ti ti-check" />
                          <span className="ttm-list-li-content">
                            Design guidance

                          </span>
                        </li>
                      </ul>
                    </div>
                    <div className="col-md-6">
                      <ul className="ttm-list ttm-list-style-icon">
                        <li>
                          <i className="ti ti-check" />
                          <span className="ttm-list-li-content">
                            Vastu-friendly options
                          </span>
                        </li>
                        <li>
                          <i className="ti ti-check" />
                          <span className="ttm-list-li-content">
                            Designs based on  budget

                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <Link
                    className="ttm-btn ttm-btn-size-md ttm-btn-shape-squar ttm-btn-style-border ttm-icon-btn-right ttm-btn-color-darkgrey mt-40 res-991-mt-30"
                    to="/services"
                    tabIndex={0}
                  >
                    Read More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/*welcome-section end*/}
        {/*zero_padding-section*/}
        <ServicesSection/>
        {/*zero_padding-section end*/}
        {/* procedure-section */}
        <section className="ttm-row procedure-section clearfix">
          <div className="container">
            <div className="row">
              <div className="col-lg-7 col-md-8 col-sm-10 m-auto">
                {/* section title */}
                <div className="section-title title-style-center_text">
                  <div className="title-header">
                    <h3>Work Stages</h3>
                    <h2 className="title">Best Solutions For Your Dream</h2>
                  </div>
                  <p>
                    Client’s often don’t know what to expect during the interior
                    design process, so we’ve put together our guide work stages
                  </p>
                </div>
                {/* section title end */}
              </div>
            </div>
            {/* row */}
            <div className="col-lg-12">
              <div className="featuredbox-number processbox">
                <div className="row">
                  <div className="col-lg-3 col-md-6 col-sm-6">
                    {/* featured-imagebox */}
                    <div className="featured-icon-box icon-align-top-content style4">
                      <div className="featured-icon">
                        <div className="ttm-icon ttm-icon_element-border ttm-icon_element-color-skincolor ttm-icon_element-size-xl ttm-icon_element-style-rounded">
                          <i className="flaticon flaticon-workspace" />
                          <span className="ttm-num" />
                        </div>
                      </div>
                      <div className="featured-content">
                        <div className="featured-title featured-title-11">
                          <h3>The Feasibility</h3>
                        </div>
                        <div className="featured-desc">
                          <p>
                            This initial phase of the project includes preliminary
                            studies
                          </p>
                        </div>
                      </div>
                    </div>
                    {/* featured-imagebox end*/}
                  </div>
                  <div className="col-lg-3 col-md-6 col-sm-6">
                    {/* featured-imagebox */}
                    <div className="featured-icon-box icon-align-top-content style4">
                      <div className="featured-icon">
                        <div className="ttm-icon ttm-icon_element-border ttm-icon_element-color-skincolor ttm-icon_element-size-xl ttm-icon_element-style-rounded">
                          <i className="flaticon flaticon-interior-design-1" />
                          <span className="ttm-num" />
                        </div>
                      </div>
                      <div className="featured-content">
                        <div className="featured-title featured-title-11">
                          <h3>The Development</h3>
                        </div>
                        <div className="featured-desc">
                          <p>
                            we get into the detail of the scheme. We’ll refine the
                            internal
                          </p>
                        </div>
                      </div>
                    </div>
                    {/* featured-imagebox end*/}
                  </div>
                  <div className="col-lg-3 col-md-6 col-sm-6">
                    {/* featured-imagebox */}
                    <div className="featured-icon-box icon-align-top-content style4">
                      <div className="featured-icon">
                        <div className="ttm-icon ttm-icon_element-border ttm-icon_element-color-skincolor ttm-icon_element-size-xl ttm-icon_element-style-rounded">
                          <i className="flaticon flaticon-windows" />
                          <span className="ttm-num" />
                        </div>
                      </div>
                      <div className="featured-content">
                        <div className="featured-title featured-title-11">
                          <h3>Full Mobilization</h3>
                        </div>
                        <div className="featured-desc">
                          <p>
                            Once the contractor is appointed, will workshops to
                            review
                          </p>
                        </div>
                      </div>
                    </div>
                    {/* featured-imagebox end*/}
                  </div>
                  <div className="col-lg-3 col-md-6 col-sm-6">
                    {/* featured-imagebox */}
                    <div className="featured-icon-box icon-align-top-content style4">
                      <div className="featured-icon">
                        <div className="ttm-icon ttm-icon_element-border ttm-icon_element-color-skincolor ttm-icon_element-size-xl ttm-icon_element-style-rounded">
                          <i className="flaticon flaticon-interior-design" />
                          <span className="ttm-num" />
                        </div>
                      </div>
                      <div className="featured-content">
                        <div className="featured-title featured-title-11">
                          <h3>Post PC Work</h3>
                        </div>
                        <div className="featured-desc">
                          <p>
                            The project concludes will visit site to inspect all the
                            works
                          </p>
                        </div>
                      </div>
                    </div>
                    {/* featured-imagebox end*/}
                  </div>
                </div>
              </div>
            </div>
            {/* row end */}
          </div>
        </section>
        {/* procedure-section end */}
        {/*fid-section*/}
        <section className="ttm-row fid-section ttm-bgcolor-grey clearfix">
          <div className="container">
            <div className="row no-gutters">
              <div className="col-lg-12 col-md-12">
                <div className="row no-gutters ttm-vertical_sep">
                  <div className="col-lg-3 col-md-6 col-sm-6 ttm-box-col-wrapper">
                    {/* ttm-fid */}
                    <div className="ttm-fid inside ttm-fid-with-icon ttm-fid-view-top_icon style2">
                      <div className="ttm-fid-contents">
                        <h4 className="ttm-fid-inner">
                          <span
                            data-appear-animation="animateDigits"
                            data-from={0}
                            data-to={4}
                            data-interval={1}
                            data-before=""
                            data-before-style="sup"
                            data-after=""
                            data-after-style="sub"
                            className="numinate"
                          >
                            4
                          </span>
                          <span className="ml_15 res-991-ml-0">k</span>
                        </h4>
                        <h3 className="ttm-fid-title">Projects Completed</h3>
                      </div>
                    </div>
                    {/* ttm-fid end */}
                  </div>
                  <div className="col-lg-3 col-md-6 col-sm-6 ttm-box-col-wrapper">
                    {/* ttm-fid */}
                    <div className="ttm-fid inside ttm-fid-with-icon ttm-fid-view-top_icon style2">
                      <div className="ttm-fid-contents">
                        <h4 className="ttm-fid-inner">
                          <span
                            data-appear-animation="animateDigits"
                            data-from={0}
                            data-to={27}
                            data-interval={5}
                            data-before=""
                            data-before-style="sup"
                            data-after=""
                            data-after-style="sub"
                            className="numinate"
                          >
                            27
                          </span>
                        </h4>
                        <h3 className="ttm-fid-title">Awards Win</h3>
                      </div>
                    </div>
                    {/* ttm-fid end */}
                  </div>
                  <div className="col-lg-3 col-md-6 col-sm-6 ttm-box-col-wrapper">
                    {/* ttm-fid */}
                    <div className="ttm-fid inside ttm-fid-with-icon ttm-fid-view-top_icon style2">
                      <div className="ttm-fid-contents">
                        <h4 className="ttm-fid-inner">
                          <span
                            data-appear-animation="animateDigits"
                            data-from={0}
                            data-to={845}
                            data-interval={5}
                            data-before=""
                            data-before-style="sup"
                            data-after=""
                            data-after-style="sub"
                            className="numinate"
                          >
                            845
                          </span>
                        </h4>
                        <h3 className="ttm-fid-title">Team Members</h3>
                      </div>
                    </div>
                    {/* ttm-fid end */}
                  </div>
                  <div className="col-lg-3 col-md-6 col-sm-6 ttm-box-col-wrapper">
                    {/* ttm-fid */}
                    <div className="ttm-fid inside ttm-fid-with-icon ttm-fid-view-top_icon style2">
                      <div className="ttm-fid-contents">
                        <h4 className="ttm-fid-inner">
                          <span
                            data-appear-animation="animateDigits"
                            data-from={0}
                            data-to={6}
                            data-interval={1}
                            data-before=""
                            data-before-style="sup"
                            data-after=""
                            data-after-style="sub"
                            className="numinate"
                          >
                            6
                          </span>
                          <span className="ml_15 res-991-ml-0">k+</span>
                        </h4>
                        <h3 className="ttm-fid-title">Award Winner</h3>
                      </div>
                    </div>
                    {/* ttm-fid end */}
                  </div>
                </div>
              </div>
            </div>
            {/* row end */}
          </div>
        </section>
        {/*fid-section end*/}

      </div>
    </>

  )
}

export default About
