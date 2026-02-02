import { useEffect } from 'react';
import { Link } from 'react-router-dom'

const Slider = () => {


  return (
    <div className="ttm-rev_slider-wide">
      {/* START homemainclassicslider REVOLUTION SLIDER 6.1.8 */}
      <rs-module-wrap id="rev_slider_1_1_wrapper" data-source="gallery">
        <rs-module
          id="rev_slider_1_1"
          style={{ display: "none" }}
          data-version="6.1.8"
        >
          <rs-slides>
            <rs-slide
              data-key="rs-1"
              data-title="Slide"
              data-thumb="/assets/images/slides/slider-mainbg-001.jpg"
              data-anim="ei:d;eo:d;s:d;r:0;t:grayscalecross;sl:d;"
            >
              <img
                src="/assets/images/slides/slider-mainbg-001.jpg"
                title="slider-bg001"
                width={1741}
                height={700}
                className="rev-slidebg"
                data-no-retina=""
              />
              <rs-layer
                id="slider-1-slide-1-layer-1"
                data-type="text"
                data-color="#c99d3e"
                data-rsp_ch="on"
                data-xy="x:r,r,c,c;xo:671px,671px,0,-239px;y:m;yo:-39px,-39px,-123px,-40px;"
                data-text="w:normal;s:15,15,17,10;l:26,26,16,9;fw:700;a:right;"
                data-vbility="t,t,t,f"
                data-frame_0="x:-50,-50,-29,-17;"
                data-frame_1="st:300;sp:600;sR:300;"
                data-frame_999="o:0;st:w;sR:8100;"
                style={{
                  zIndex: 10,
                  fontFamily: "Lato",
                  textTransform: "uppercase"
                }}
              >
                A Trendy Luxury
              </rs-layer>
              <rs-layer
                id="slider-1-slide-1-layer-2"
                data-type="text"
                data-color="rgba(255, 255, 255, 0.77)"
                data-rsp_ch="on"
                data-xy="x:r;xo:671px,671px,-371px,-402px;y:m;yo:35px,35px,13px,47px;"
                data-text="w:normal;s:16,16,14,8;l:30,30,20,12;a:right;"
                dat-dim="w:477px,477px,302px,186px;h:auto,auto,85px,52px;"
                data-vbility="t,t,f,f"
                data-frame_0="x:-50,-50,-29,-17;"
                data-frame_1="st:330;sp:500;sR:330;"
                data-frame_999="o:0;st:w;sR:8170;"
                style={{ zIndex: 11, fontFamily: "Lato" }}
              >
                Modern design consultancy firm that brings sensitivity to the
                design <br /> top restaurants, hotels, offices &amp; homes around
                the world. We stand <br /> for quality, safety and credibility.

              </rs-layer>
              <a
                id="slider-1-slide-1-layer-4"
                className="rs-layer"
                href="https://api.whatsapp.com/message/K33MONSH2BGDG1"
                target="_blank"
                rel="nofollow"
                data-type="text"
                data-rsp_ch="on"
                data-xy="x:c;xo:-119px,-119px,-14px,-315px;y:m;yo:118px,118px,59px,-62px;"
                data-text="w:normal;s:20,20,16,9;l:28,28,16,9;"
                data-vbility="t,t,t,f"
                data-frame_0="sX:0.9;sY:0.9;"
                data-frame_1="st:650;sp:400;sR:650;"
                data-frame_999="o:0;st:w;sR:7950;"
                data-frame_hover="c:#c99d3e;"
                style={{ zIndex: 13, fontFamily: "Roboto" }}
              >
                <i className="fa fa-whatsapp" />
              </a>
              <a
                id="slider-1-slide-1-layer-5"
                className="rs-layer"
                target="_blank" href="https://www.instagram.com/ssinteriorsanddecors_jadcharla"
                rel="nofollow"
                data-type="text"
                data-rsp_ch="on"
                data-xy="x:c;xo:-86px,-86px,13px,-337px;y:m;yo:118px,118px,59px,-10px;"
                data-text="w:normal;s:20,20,16,9;l:28,28,16,9;"
                data-vbility="t,t,t,f"
                data-frame_0="sX:0.9;sY:0.9;"
                data-frame_1="st:540;sp:400;sR:540;"
                data-frame_999="o:0;st:w;sR:8060;"
                data-frame_hover="c:#c99d3e;"
                style={{ zIndex: 14, fontFamily: "Roboto" }}
              >
                <i className="fa fa-instagram" />
              </a>
              <a
                id="slider-1-slide-1-layer-6"
                className="rs-layer"
                href="https://www.youtube.com/@SSInteriorsAndDecors-Jadcharla"
                target="_blank"
                rel="nofollow"
                data-type="text"
                data-rsp_ch="on"
                data-xy="x:c;xo:-55px,-55px,39px,-327px;y:m;yo:118px,118px,59px,8px;"
                data-text="w:normal;s:20,20,16,9;l:28,28,16,9;"
                data-vbility="t,t,t,f"
                data-frame_0="sX:0.9;sY:0.9;"
                data-frame_1="st:410;sp:400;sR:410;"
                data-frame_999="o:0;st:w;sR:8190;"
                data-frame_hover="c:#c99d3e;"
                style={{ zIndex: 15, fontFamily: "Roboto" }}
              >
                <i className="fa fa-youtube" />
              </a>
              <rs-layer
                id="slider-1-slide-1-layer-7"
                data-type="shape"
                data-color="rgb(255, 255, 255)"
                data-rsp_ch="on"
                data-xy="x:c;xo:-10px,-10px,-669px,-355px;y:m;yo:44px,44px,15px,30px;"
                data-text="w:normal;s:20,20,11,6;l:0,0,14,8;"
                data-dim="w:2px,2px,1px,1px;h:260px,260px,154px,95px;"
                data-vbility="t,t,t,f"
                data-frame_0="y:-50,-50,-29,-17;"
                data-frame_1="st:220;sp:500;sR:220;"
                data-frame_999="o:0;st:w;sR:8280;"
                style={{ zIndex: 16, backgroundColor: "rgb(205, 162, 116)" }}
              ></rs-layer>
              <rs-layer
                id="slider-1-slide-1-layer-8"
                data-type="text"
                data-color="rgb(255, 255, 255)"
                data-rsp_ch="on"
                data-xy="x:r,r,c,c;xo:79px,79px,0,0;y:m;yo:-35px,-35px,-71px,-60px;"
                data-text="w:normal;s:60,60,60,38;l:74,74,70,40;fw:700;"
                data-frame_0="x:50,50,29,17;"
                data-frame_1="st:170;sp:900;sR:170;"
                data-frame_999="o:0;st:w;sR:7930;"
                style={{ zIndex: 17, fontFamily: "Lato" }}
              >
                A Natural Aptitude
              </rs-layer>
              <rs-layer
                id="slider-1-slide-1-layer-9"
                data-type="text"
                data-color="rgb(255, 255, 255)"
                data-rsp_ch="on"
                data-xy="x:r,r,c,c;xo:119px,119px,0,0;y:m;yo:39px,39px,0,-9px;"
                data-text="w:normal;s:60,60,60,38;l:74,74,70,40;fw:700;"
                data-frame_0="x:50,50,29,17;"
                data-frame_1="st:250;sp:900;sR:250;"
                data-frame_999="o:0;st:w;sR:7850;"
                style={{ zIndex: 18, fontFamily: "Lato" }}
              >
                Towards The Arts
              </rs-layer>
              <Link
                id="slider-1-slide-1-layer-10"
                className="rs-layer ttm-btn"
                to="/services"
                target="_self"
                rel="nofollow"
                data-type="text"
                data-color="#c99d3e"
                data-rsp_ch="on"
                data-xy="x:c;xo:136px,136px,0,0;y:m;yo:128px,128px,107px,48px;"
                data-text="w:normal;s:15,15,14,14;l:26,26,15,15;fw:700;a:center;"
                data-padding="t:7,7,7,7;r:30,30,30,30;b:8,8,8,8;l:30,30,30,30;"
                data-border="bos:solid;boc:#c99d3e;bow:1px,1px,1px,1px;bor:0px,0px,0px,0px;"
                data-frame_0="x:50,50,29,17;"
                data-frame_1="st:380;sp:500;sR:380;"
                data-frame_999="o:0;st:w;sR:8120;"
                data-frame_hover="c:#fff;bgc:#c99d3e;boc:#c99d3e;bor:0px,0px,0px,0px;bos:solid;bow:1px,1px,1px,1px;"
                style={{
                  zIndex: 19,
                  fontFamily: "Open Sans",
                  textTransform: "capitalize"
                }}
              >
                Our Services!
              </Link>
              <rs-layer
                id="slider-1-slide-1-layer-11"
                className="ttm-single-img rs-layer"
                data-type="image"
                data-color="rgb(255, 255, 255)"
                data-rsp_ch="on"
                data-xy="xo:-139px,-139px,-36px,-22px;"
                data-text="w:normal;s:20,20,11,6;l:0,0,14,8;"
                data-dim="w:99px,99px,58px,35px;h:472px,472px,281px,173px;"
                data-frame_0="y:-50,-50,-29,-17;"
                data-frame_1="st:1090;sp:600;sR:1090;"
                data-frame_999="o:0;st:w;sR:7310;"
                style={{ zIndex: 20 }}
              >
                <img
                  className="img-fluid"
                  src="/assets/images/slides/single_img1.png"
                  width={99}
                  height={472}
                  alt="images"
                />
              </rs-layer>
            </rs-slide>
            <rs-slide
              data-key="rs-4"
              data-title="Slide"
              data-thumb="/assets/images/slides/slider-mainbg-002.jpg"
              data-anim="ei:d;eo:d;s:d;r:0;t:grayscalecross;sl:d;"
            >
              <img
                src="/assets/images/slides/slider-mainbg-002.jpg"
                title="slider-bg002"
                width={1920}
                height={830}
                className="rev-slidebg"
                data-no-retina=""
              />
              <rs-layer
                id="slider-1-slide-4-layer-1"
                data-type="shape"
                data-rsp_ch="on"
                data-xy="xo:50px,50px,1065px,-355px;y:m;yo:28px,28px,-82px,30px;"
                data-text="w:normal;s:20,20,11,6;l:0,0,14,8;"
                data-dim="w:4px,4px,2px,1px;h:220px,220px,131px,80px;"
                data-vbility="t,t,f,f"
                data-frame_0="y:-50,-50,-29,-17;"
                data-frame_1="st:220;sp:500;sR:220;"
                data-frame_999="o:0;st:w;sR:8280;"
                style={{ zIndex: 8, backgroundColor: "rgb(205, 162, 116)" }}
              ></rs-layer>
              <rs-layer
                id="slider-1-slide-4-layer-2"
                data-type="text"
                data-color="#c99d3e"
                data-rsp_ch="on"
                data-xy="x:l,l,c,c;xo:51px,51px,0,-239px;y:m;yo:-119px,-119px,-129px,-40px;"
                data-text="w:normal;s:15,15,16,9;l:26,26,15,9;fw:700;a:right;"
                data-vbility="t,t,t,f"
                data-frame_0="x:-50,-50,-29,-17;"
                data-frame_1="st:300;sp:600;sR:300;"
                data-frame_999="o:0;st:w;sR:8100;"
                style={{
                  zIndex: 9,
                  fontFamily: "Lato",
                  textTransform: "uppercase"
                }}
              >
                A Trendy Luxury
              </rs-layer>
              <rs-layer
                id="slider-1-slide-4-layer-3"
                data-type="text"
                data-color="rgb(255, 255, 255)"
                data-rsp_ch="on"
                data-xy="x:l,l,c,c;xo:90px,90px,0,0;y:m;yo:-56px,-56px,-76px,-70px;"
                data-text="w:normal;s:55,55,50,38;l:74,74,50,40;fw:300;"
                data-frame_0="x:50,50,29,17;"
                data-frame_1="st:170;sp:900;sR:170;"
                data-frame_999="o:0;st:w;sR:7930;"
                style={{ zIndex: 10, fontFamily: "Lato" }}
              >
                Innovate You,
              </rs-layer>
              <rs-layer
                id="slider-1-slide-4-layer-4"
                data-type="text"
                data-color="rgb(255, 255, 255)"
                data-rsp_ch="on"
                data-xy="x:l,l,c,c;xo:90px,90px,0,0;y:m;yo:18px,18px,-7px,-19px;"
                data-text="w:normal;s:80,80,65,38;l:74,74,70,40;fw:700;"
                data-frame_0="x:50,50,29,17;"
                data-frame_1="st:250;sp:900;sR:250;"
                data-frame_999="o:0;st:w;sR:7850;"
                style={{ zIndex: 11, fontFamily: "Lato" }}
              >
                Innovate Your <span className="ttm-textcolor-skincolor">Home</span>
              </rs-layer>
              <rs-layer
                id="slider-1-slide-4-layer-5"
                data-type="text"
                data-color="rgba(255, 255, 255, 0.77)"
                data-rsp_ch="on"
                data-xy="xo:94px,94px,1029px,-402px;y:m;yo:103px,103px,15px,47px;"
                data-text="w:normal;s:16,16,14,8;l:30,30,25,15;"
                data-dim="w:597px,597px,541px,333px;"
                data-vbility="t,t,f,f"
                data-frame_0="x:-50,-50,-29,-17;"
                data-frame_1="st:330;sp:500;sR:330;"
                data-frame_999="o:0;st:w;sR:8170;"
                style={{ zIndex: 12, fontFamily: "Lato" }}
              >
                SS Interiors and Decors is a leading interior design consultancy  <br />
                delivering  designs to top restaurants, hotels, offices &amp; homes.  <br />
                We stand for quality, safety, and credibility.
              </rs-layer>
              <Link
                id="slider-1-slide-4-layer-6"
                className="rs-layer ttm-btn"
                to="/about"
                target="_blank"
                rel="nofollow"
                data-type="text"
                data-color="#c99d3e"
                data-rsp_ch="on"
                data-xy="x:l,l,c,c;xo:52px,52px,0,0;y:m;yo:194px,194px,61px,33px;"
                data-text="w:normal;s:15,15,15,14;l:26,26,15,15;fw:700;a:center;"
                data-padding="t:7,7,7,7;r:30,30,30,30;b:8,8,8,8;l:30,30,30,30;"
                data-border="bos:solid;boc:#c99d3e;bow:1px,1px,1px,1px;bor:0px,0px,0px,0px;"
                data-frame_0="y:100%;"
                data-frame_1="e:power4.inOut;st:380;sp:500;sR:380;"
                data-frame_999="o:0;st:w;sR:8120;"
                data-frame_hover="c:#fff;bgc:#c99d3e;boc:#c99d3e;bor:0px,0px,0px,0px;bos:solid;bow:1px,1px,1px,1px;"
                style={{
                  zIndex: 13,
                  fontFamily: "Lato",
                  textTransform: "capitalize"
                }}
              >
                Read More
              </Link>
              <rs-layer
                id="slider-1-slide-4-layer-7"
                data-type="text"
                data-color="#c99d3e"
                data-rsp_ch="on"
                data-xy="xo:219px,219px,944px,582px;yo:568px,568px,204px,125px;"
                data-text="w:normal;s:29,29,16,9;l:50,50,29,17;"
                data-vbility="t,t,f,f"
                data-frame_0="y:100%;"
                data-frame_1="e:power4.inOut;st:560;sp:500;sR:560;"
                data-frame_999="o:0;st:w;sR:7940;"
                style={{ zIndex: 14 }}
              >
                <i className="fa fa-phone" />
              </rs-layer>
              <rs-layer
                id="slider-1-slide-4-layer-8"
                data-type="text"
                data-color="rgb(255, 255, 255)"
                data-rsp_ch="on"
                data-xy="x:l,l,c,c;xo:254px,254px,0,0;y:m;yo:196px,196px,116px,76px;"
                data-text="w:normal;s:18,18,17,15;l:26,26,17,20;a:right;"
                data-frame_0="y:100%;"
                data-frame_1="e:power4.inOut;st:560;sp:500;sR:560;"
                data-frame_999="o:0;st:w;sR:7940;"
                style={{ zIndex: 15 }}
              >
                <a href="tel:+919703364936" target="_blank" rel="noopener noreferrer" className='text-white'>
                <strong>Call:</strong> +91 970 336 4936
                </a>
              </rs-layer>
              <rs-layer
                id="slider-1-slide-4-layer-9"
                className="ttm-single-img rs-layer"
                data-type="image"
                data-color="rgb(255, 255, 255)"
                data-rsp_ch="on"
                data-xy="xo:1011px,1011px,604px,372px;yo:-71px,-71px,-41px,-25px;"
                data-text="w:normal;s:20,20,11,6;l:0,0,14,8;"
                data-dim="w:49px,49px,28px,17px;h:333px,333px,199px,122px;"
                data-frame_0="y:-50,-50,-29,-17;"
                data-frame_1="st:1490;sp:600;sR:1490;"
                data-frame_999="o:0;st:w;sR:6910;"
                style={{ zIndex: 16 }}
              >
                <img
                  className="img-fluid"
                  src="/assets/images/slides/single_img1.png"
                  width={49}
                  height={333}
                  alt="images"
                />
              </rs-layer>
            </rs-slide>

          </rs-slides>
          <rs-progress
            className="rs-bottom"
            style={{ visibility: "hidden !important" }}
          />
        </rs-module>
      </rs-module-wrap>
      {/* END REVOLUTION SLIDER */}
    </div>
  )
}

export default Slider
