const testimonialsData = [
  {
    id: 1,
    name: "Ramesh Goud",
    role: "Homeowner, Jedcharla",
    image: "/assets/images/testimonial/01.jpg",
    rating: 5,
    text: "We recently renovated our house in Jedcharla, and the design completely changed the feel of our home. The team understood our needs and delivered beyond expectations."
  },
  {
    id: 2,
    name: "Sravani Reddy",
    role: "Business Owner, Mahabubnagar",
    image: "/assets/images/testimonial/04.jpg",
    rating: 4,
    text: "I wanted a modern look for my new home but within budget. They guided us at every step and gave us a beautiful, comfortable living space."
  },
  {
    id: 3,
    name: "Mohd. Faiz Ahmed",
    role: "Software Employee, Hyderabad (Native of Jedcharla)",
    image: "/assets/images/testimonial/03.jpg",
    rating: 5,
    text: "Though I work in Hyderabad, my family home is in Jedcharla. They designed our interiors perfectly, mixing traditional style with a modern touch."
  },
  {
    id: 4,
    name: "Lakshmi Narayana",
    role: "Farmer & Landowner, Kothakota",
    image: "/assets/images/testimonial/02.jpg",
    rating: 4,
    text: "We never thought our village house could look this stylish. The space planning and furniture design were excellent and very practical for our lifestyle."
  }
];


const Testimonials = () => {
  return (
    <section className="ttm-row bottom_zero_padding-section clearfix pt-lg-0 pb-lg-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-8 col-md-10 col-sm-12 m-auto">
            <div className="section-title title-style-center_text">
              <div className="title-header">
                <h3>What People Say</h3>
                <h2 className="title">Words Of Our Clients</h2>
              </div>
            </div>
          </div>
        </div>

        <div
          className="row slick_slider"
          data-slick='{"slidesToShow": 3, "slidesToScroll": 1, "arrows":false, "autoplay":false, "infinite":true, "responsive": [{"breakpoint":992,"settings":{"slidesToShow": 2}}, {"breakpoint":540,"settings":{"slidesToShow": 1}}]}'
        >
          {testimonialsData.map((item) => (
            <div className="col-lg-6" key={item.id}>
              <div className="testimonials style1">
                <div className="testimonials-inner-item">
                  <div className="testimonial-content">
                    
                    {/* Rating */}
                    <div className="ttm-ratting-star">
                      {[...Array(5)].map((_, i) => (
                        <i
                          key={i}
                          className={`fa ${i < item.rating ? "fa-star" : "fa-star-o"}`}
                        />
                      ))}
                    </div>

                    {/* Text */}
                    <blockquote>{item.text}</blockquote>

                    {/* Avatar */}
                    <div className="testimonial-avatar">
                      <div className="testimonial-img">
                        <img
                          width={150}
                          height={150}
                          className="img-fluid rounded-circle"
                          src={item.image}
                          alt={item.name}
                        />
                      </div>
                      <div className="testimonial-caption">
                        <h3>{item.name}</h3>
                        <label>{item.role}</label>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
