import "./footer.css"

export default function Footer() {
    return (
        <footer className='footer'>
            <div className="footer-top">
                <div className="footer-section">
                    <div className="footer-logo">
                        <h2>Asthera</h2>
                        <p>PLASTIC SURGERY</p>
                    </div>
                    <p className="footer-about">
                        Leading cosmetic surgery clinic in New Delhi offering natural-looking results with personalized care.
                    </p>
                </div>

                <div className="footer-section">
                    <h3>Quick Links</h3>
                    <ul className="footer-links">
                        <li><a href="#">Home</a></li>
                        <li><a href="#">About Us</a></li>
                        <li><a href="#">Procedures</a></li>
                        <li><a href="#">Before & After</a></li>
                        <li><a href="#">Our Surgeons</a></li>
                        <li><a href="#">Contact Us</a></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3>Contact Us</h3>
                    <ul className="footer-contact">
                        <li>📍 123 Wellness Blvd, New Delhi, India</li>
                        <li>📞 +91 98765 43210</li>
                        <li>📧 [EMAIL_ADDRESS]</li>
                        <li>⏰ Mon-Sat: 9:00 AM - 7:00 PM</li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3>Our Services</h3>
                    <ul className="footer-services">
                        <li><a href="#">Facelift</a></li>
                        <li><a href="#">Rhinoplasty</a></li>
                        <li><a href="#">Breast Augmentation</a></li>
                        <li><a href="#">Liposuction</a></li>
                        <li><a href="#">Tummy Tuck</a></li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <p className="copyright">
                    © 2024 Asthera Plastic Surgery. All rights reserved.
                </p>
                <div className="footer-social">
                    <a href="#"><i className="fab fa-instagram"></i></a>
                    <a href="#"><i className="fab fa-facebook-f"></i></a>
                    <a href="#"><i className="fab fa-youtube"></i></a>
                </div>
            </div>
        </footer>
    )
}
