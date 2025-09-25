import React from "react";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

const Header = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm fixed-top">
        <div className="container">
          <a className="navbar-brand fw-bold text-uppercase" href="#">
            Elshafei Mohamed
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a
                  className="nav-link active"
                  aria-current="page"
                  href="#slider"
                >
                  Slider
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#cards">
                  Cards
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#footer">
                  Footer
                </a>
              </li>

              <li className="nav-item">
                <a className="btn btn-primary ms-3 px-3" href="#">
                  Get Started
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Header;
