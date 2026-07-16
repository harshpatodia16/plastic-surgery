import "./testimonial.css";

const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    location: "Delhi",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    review:
    "From the very first consultation, I felt comfortable and well-informed. The surgeon listened to my concerns and delivered results that exceeded my expectations. I feel more confident than ever!",
    rating: "★★★★★",
  },
  {
    id: 2,
    name: "Priya Verma",
    location: "Mumbai",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "The entire team was professional, caring, and supportive throughout my journey. My recovery was smooth, and the results look completely natural. I couldn't be happier.",
    rating: "★★★★★",
  },
  {
    id: 3,
    name: "Amit Singh",
    location: "Jaipur",
    image: "https://randomuser.me/api/portraits/men/55.jpg",
    review:
      "I was nervous before my procedure, but the staff made me feel at ease. The attention to detail and personalized care were outstanding. Highly recommended!",
    rating: "★★★★★",
  },
];

function Testimonial() {
  return (
    <section className="testimonial-section">
      <div className="testimonial-heading">
        <h2>What Our Patients Say</h2>
        <p>Read reviews from our happy patients.</p>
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