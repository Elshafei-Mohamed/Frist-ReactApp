import React from "react";

const Footer = () => {
  return (
    <>
      <footer class="modern-footer">
        {/* <!-- Main Footer Content --> */}
        <div id="footer" class="footer-top">
          <div class="container">
            <div class="row">
              {/* <!-- Company Info --> */}
              <div class="col-lg-4 col-md-6 mb-4">
                <div class="footer-widget">
                  <div class="footer-logo">
                    <h3 class="logo-text">My Brand</h3>
                    <p class="tagline">Innovating Tomorrow's Solutions Today</p>
                  </div>
                  <p class="footer-desc">
                    We are a leading technology company dedicated to creating
                    innovative solutions that transform businesses and improve
                    lives worldwide.
                  </p>
                  <div class="social-links">
                    <a href="#" class="social-link" aria-label="Facebook">
                      <i class="bi bi-facebook"></i>
                    </a>
                    <a href="#" class="social-link" aria-label="Twitter">
                      <i class="bi bi-twitter"></i>
                    </a>
                    <a href="#" class="social-link" aria-label="LinkedIn">
                      <i class="bi bi-linkedin"></i>
                    </a>
                    <a href="#" class="social-link" aria-label="Instagram">
                      <i class="bi bi-instagram"></i>
                    </a>
                    <a href="#" class="social-link" aria-label="YouTube">
                      <i class="bi bi-youtube"></i>
                    </a>
                  </div>
                </div>
              </div>

              {/* <!-- Quick Links --> */}
              <div class="col-lg-2 col-md-6 mb-4">
                <div class="footer-widget">
                  <h4 class="widget-title">Quick Links</h4>
                  <ul class="footer-links">
                    <li>
                      <a href="#">
                        <i class="bi bi-chevron-right"></i> Home
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i class="bi bi-chevron-right"></i> About Us
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i class="bi bi-chevron-right"></i> Services
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i class="bi bi-chevron-right"></i> Products
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i class="bi bi-chevron-right"></i> Blog
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i class="bi bi-chevron-right"></i> Careers
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              {/* <!-- Services --> */}
              <div class="col-lg-2 col-md-6 mb-4">
                <div class="footer-widget">
                  <h4 class="widget-title">Services</h4>
                  <ul class="footer-links">
                    <li>
                      <a href="#">
                        <i class="bi bi-chevron-right"></i> Web Development
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i class="bi bi-chevron-right"></i> Mobile Apps
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i class="bi bi-chevron-right"></i> Cloud Solutions
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i class="bi bi-chevron-right"></i> AI & Machine
                        Learning
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i class="bi bi-chevron-right"></i> Consulting
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i class="bi bi-chevron-right"></i> Support
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              {/* <!-- Contact & Newsletter --> */}
              <div class="col-lg-4 col-md-6 mb-4">
                <div class="footer-widget">
                  <h4 class="widget-title">Contact Us</h4>
                  <div class="contact-info">
                    <div class="contact-item">
                      <i class="bi bi-geo-alt"></i>
                      <p>123 Tech Street, Silicon Valley, CA 94025</p>
                    </div>
                    <div class="contact-item">
                      <i class="bi bi-telephone"></i>
                      <p>+1 (555) 123-4567</p>
                    </div>
                    <div class="contact-item">
                      <i class="bi bi-envelope"></i>
                      <p>info@example.com</p>
                    </div>
                  </div>

                  <div class="newsletter">
                    <h5>Subscribe to Newsletter</h5>
                    <p>Get the latest updates and news</p>
                    <form class="newsletter-form">
                      <div class="input-group">
                        <input
                          type="email"
                          class="form-control"
                          placeholder="Your email"
                          required
                        />
                        <button class="btn btn-primary" type="submit">
                          <i class="bi bi-send"></i>
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* <!-- Footer Bottom --> */}
        <div class="footer-bottom">
          <div class="container">
            <div class="row align-items-center">
              <div class="col-md-6">
                <p class="copyright">
                  &copy;Elsafei Mohamed. All rights reserved. |
                  <a href="#">Privacy Policy</a> |
                  <a href="#">Terms of Service</a>
                </p>
              </div>
              <div class="col-md-6">
                <div class="payment-methods">
                  <span>We Accept:</span>
                  <i class="bi bi-credit-card-2-front"></i>
                  <i class="bi bi-paypal"></i>
                  <i class="bi bi-apple"></i>
                  <i class="bi bi-google"></i>
                  <i class="bi bi-amazon"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* <!-- Back to Top Button --> */}
        <button class="back-to-top" id="backToTop">
          <i class="bi bi-arrow-up"></i>
        </button>
      </footer>
    </>
  );
};

export default Footer;
