const Clients = () => {
  return (
    <div className="ttm-row client-section mt_115 res-991-mt-45 ttm-bgcolor-grey clearfix">
          <div className="container">
            {/* row */}
            <div className="row text-center">
              <div className="col-md-12">
                {/* slick_slider */}
                <div
                  className="row slick_slider"
                  data-slick='{"slidesToShow": 5, "slidesToScroll": 1, "arrows":false, "autoplay":true, "infinite":true, "responsive": [{"breakpoint":1200,"settings":{"slidesToShow": 5}}, {"breakpoint":1024,"settings":{"slidesToShow": 4}}, {"breakpoint":777,"settings":{"slidesToShow": 3}}, {"breakpoint":575,"settings":{"slidesToShow": 2}}]}'
                >
                  <div className="col-lg-12">
                    <div className="client-box">
                      <div className="client-thumbnail">
                        <img
                          width={178}
                          height={70}
                          className="img-fluid"
                          src="/assets/images/client/client-01.png"
                          alt="image"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="client-box">
                      <div className="client-thumbnail">
                        <img
                          width={178}
                          height={70}
                          className="img-fluid"
                          src="/assets/images/client/client-02.png"
                          alt="image"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="client-box">
                      <div className="client-thumbnail">
                        <img
                          width={178}
                          height={70}
                          className="img-fluid"
                          src="/assets/images/client/client-03.png"
                          alt="image"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="client-box">
                      <div className="client-thumbnail">
                        <img
                          width={178}
                          height={70}
                          className="img-fluid"
                          src="/assets/images/client/client-04.png"
                          alt="image"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="client-box">
                      <div className="client-thumbnail">
                        <img
                          width={178}
                          height={70}
                          className="img-fluid"
                          src="/assets/images/client/client-05.png"
                          alt="image"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="client-box">
                      <div className="client-thumbnail">
                        <img
                          width={178}
                          height={70}
                          className="img-fluid"
                          src="/assets/images/client/client-01.png"
                          alt="image"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                {/* ttm-client end */}
              </div>
            </div>
            {/* row end */}
          </div>
        </div>
  )
}

export default Clients
