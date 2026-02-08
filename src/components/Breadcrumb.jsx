import { Link } from "react-router-dom";

const Breadcrumb = ({ title = "Page" }) => {
  return (
    <div className="ttm-page-title-row">
      <div className="ttm-page-title-row-inner">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <div className="page-title-heading">
                <h2 className="title">{title}</h2>
              </div>

              <div className="breadcrumb-wrapper">
                <div className="container">
                  <div className="breadcrumb-wrapper-inner">
                    <span>
                      <Link to="/" className="home">
                        <i className="themifyicon ti-home" />
                        &nbsp;&nbsp;Home
                      </Link>
                    </span>
                    <span className="ttm-bread-sep">&nbsp; / &nbsp;</span>
                    <span>{title}</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Breadcrumb;
