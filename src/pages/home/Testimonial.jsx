import "./testimonial.css";

const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    location: "Delhi",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "Our trip was perfectly planned. The hotels, transport, and sightseeing were excellent.",
    rating: "★★★★★",
  },
  {
    id: 2,
    name: "Priya Verma",
    location: "Mumbai",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "Amazing experience! Everything was well organized and the support team was very helpful.",
    rating: "★★★★★",
  },
  {
    id: 3,
    name: "Amit Singh",
    location: "Jaipur",
    image: "https://randomuser.me/api/portraits/men/55.jpg",
    review:
      "Affordable packages and excellent service. I would definitely book again.",
    rating: "★★★★★",
  },
];

function Testimonial() {
  return (
    <section className="testimonial-section">
      <div className="testimonial-heading">
        <h2>What Our Travelers Say</h2>
        <p>Read reviews from our happy customers.</p>
      </div>

      <div className="testimonial-container">
        {testimonials.map((item) => (
          <div className="testimonial-card" key={item.id}>
            <img src={item.image} alt={item.name} />

            <p className="review">"{item.review}"</p>

            <h3>{item.name}</h3>

            <span>{item.location}</span>

            <div className="rating">{item.rating}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonial;