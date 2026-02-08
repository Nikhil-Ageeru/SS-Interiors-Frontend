const AboutSection = () => {
  return (
    <section className="ttm-row welcome-section clearfix">
      <div className="container">
        <div className="row">
          <div className="col-xl-5 col-lg-5 col-md-12">
            <div className="ttm_single_image-wrapper text-center p-15 border_1 d-inline-block mr_50 res-991-mr-0">
              <img
                width={520}
                height={590}
                className="img-fluid"
                src="/assets/images/bg-image/lorem.jpeg"
                alt="Interior designers in Jadcharla"
              />
            </div>
          </div>

          <div className="col-xl-7 col-lg-7 col-md-12">
            <div className="pl-70 res-991-pl-0 pt-15 res-991-pt-0 res-991-mt-40 res-991-pb-25">

              <div className="section-title">
                <div className="title-heade">
                  <h3>What We Do</h3>
                  <h2 className="title">
                    Simple, Stylish Interiors Made Easy for Your Home
                  </h2>
                </div>
              </div>

              <div className="pb-5 res-991-pb-30">
                <p>
                  New to interior design? Don’t worry — we make the process simple.
                  From choosing the right materials to final installation, we guide
                  you step by step and help you create a beautiful, comfortable
                  space that matches your taste and budget.
                </p>
              </div>

              <div className="ttm-tabs ttm-tab-style-01">
                <ul className="tabs">
                  <li className="tab active">
                    <a className="small fs-6 px-0" href="#">Curtains, Blinds & Wallpapers</a>
                  </li>
                  <li className="tab">
                    <a className="small fs-6 px-0" href="#">Custom Furniture</a>
                  </li>
                  <li className="tab">
                    <a className="small fs-6 px-0" href="#">Lighting Design</a>
                  </li>
                </ul>

                <div className="content-tab">

                  <div className="content-inner active">
                    <p>
                      <img
                        width={190}
                        height={199}
                        className="alignleft img-fluid rounded-1"
                        src="/assets/images/window-blinds.jpg"
                        alt="Curtains and blinds interior"
                      />
                      Want to refresh your room without major renovation? Curtains,
                      and window blinds can completely change how your
                      space looks and feels. We help you pick designs that suit your
                      home and control light, privacy, and style.
                    </p>
                    <ul className="ttm-list ttm-list-style-icon ttm-list-icon-color-skincolor">
                      <li><i className="flaticon-work-done ttm-textcolor-skincolor" /><span className="ttm-list-li-content">Easy fabric and design selection</span></li>
                      <li><i className="flaticon-work-done ttm-textcolor-skincolor" /><span className="ttm-list-li-content">Better light and privacy control</span></li>
                      <li><i className="flaticon-work-done ttm-textcolor-skincolor" /><span className="ttm-list-li-content">Quick way to upgrade any room</span></li>
                    </ul>
                  </div>

                  <div className="content-inner">
                    <p>
                      <img
                        width={190}
                        height={199}
                        className="alignleft img-fluid rounded-1"
                        src="/assets/images/furniture.jpg"
                        alt="Custom furniture interiors"
                      />
                      Struggling to find furniture that fits your space? We design
                      custom furniture that matches your room size and daily needs.
                      Whether it’s a sofa, wardrobe, or storage unit, we make it
                      practical, strong, and stylish.
                    </p>
                    <ul className="ttm-list ttm-list-style-icon ttm-list-icon-color-skincolor">
                      <li><i className="flaticon-work-done ttm-textcolor-skincolor" /><span className="ttm-list-li-content">Furniture made to fit your space</span></li>
                      <li><i className="flaticon-work-done ttm-textcolor-skincolor" /><span className="ttm-list-li-content">Comfortable and long-lasting materials</span></li>
                      <li><i className="flaticon-work-done ttm-textcolor-skincolor" /><span className="ttm-list-li-content">Useful storage and smart designs</span></li>
                    </ul>
                  </div>

                  <div className="content-inner">
                    <p>
                      <img
                        width={190}
                        height={199}
                        className="alignleft img-fluid rounded-1"
                        src="/assets/images/interior-lighting.jpg"
                        alt="Interior lighting design"
                      />
                      Lighting can change the mood of your home. We help you choose
                      the right lights for relaxing, working, and highlighting décor.
                      Good lighting makes your home look warm, modern, and welcoming.
                    </p>
                    <ul className="ttm-list ttm-list-style-icon ttm-list-icon-color-skincolor">
                      <li><i className="flaticon-work-done ttm-textcolor-skincolor" /><span className="ttm-list-li-content">Comfortable and eye-friendly lighting</span></li>
                      <li><i className="flaticon-work-done ttm-textcolor-skincolor" /><span className="ttm-list-li-content">Modern and energy-saving options</span></li>
                      <li><i className="flaticon-work-done ttm-textcolor-skincolor" /><span className="ttm-list-li-content">Better look and feel for every room</span></li>
                    </ul>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
