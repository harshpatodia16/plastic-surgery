import React from 'react'
import './navbar.css'

export default function Navbar() {
    return (
        <header className="site-header">
            <div className="top-bar">
                <div className="top-left">
                    <span className="info-item">📍 123 Wellness Blvd, New Delhi, India</span>
                    <span className="info-item">📞 +91 98765 43210</span>
                </div>

                <div className="top-right">
                    <div className="social-icons">
                        <a href="#" className="social-icon"><i className="fab fa-instagram"></i></a>
                        <a href="#" className="social-icon"><i className="fab fa-facebook-f"></i></a>
                        <a href="#" className="social-icon"><i className="fab fa-youtube"></i></a>
                    </div>
                    <span className="divider">|</span>
                    <a href="#" className="btn-top-book">Book Consultation</a>
                </div>
            </div>

            <nav className="navbar">
                <a href="#" className="logo-container">
                    <div className="logo-text">
                        <span className="logo-title">Asthera</span>
                        <span className="logo-subtitle">PLASTIC SURGERY</span>
                    </div>
                </a>

                <ul className="nav-menu">
                    <li className="nav-item active"><a className="nav-link" href="#">Home</a></li>
                    <li className="nav-item"><a className="nav-link" href="#">About Us</a></li>
                    <li className="nav-item"><a className="nav-link" href="#">Procedures</a></li>
                    <li className="nav-item"><a className="nav-link" href="#">Before & After</a></li>
                    <li className="nav-item"><a className="nav-link" href="#">Our Surgeons</a></li>
                    <li className="nav-item"><a className="nav-link" href="#">Blog</a></li>
                    <li className="nav-item"><a className="nav-link" href="#">Contact Us</a></li>
                </ul>

                <button className="search-btn">
                    <i className="fas fa-search search-icon"></i>
                </button>
            </nav>
        </header>
    )
}
