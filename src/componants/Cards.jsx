import React from "react";

const Cards = () => {
  return (
    <>
      <div id="cards" class="card-showcase">
        <h2 class="section-title">3D Tilt Cards</h2>
        <div class="row g-4">
          <div class="col-lg-3 col-md-6">
            <div class="card-3d-tilt">
              <div class="card-body">
                <img
                  src="https://picsum.photos/seed/product1/300/200.jpg"
                  class="card-img-top"
                  alt="Product"
                />
                <h5 class="card-title mt-3">Premium Headphones</h5>
                <p class="card-text">
                  High-quality sound with noise cancellation
                </p>
                <div class="d-flex justify-content-between align-items-center">
                  <span class="price">$299</span>
                  <button class="btn btn-primary btn-sm">Add to Cart</button>
                </div>
              </div>
            </div>
          </div>

          <div class="col-lg-3 col-md-6">
            <div class="card-3d-tilt">
              <div class="card-body">
                <img
                  src="https://picsum.photos/seed/product2/300/200.jpg"
                  class="card-img-top"
                  alt="Product"
                />
                <h5 class="card-title mt-3">Smart Watch</h5>
                <p class="card-text">Track your fitness and stay connected</p>
                <div class="d-flex justify-content-between align-items-center">
                  <span class="price">$399</span>
                  <button class="btn btn-primary btn-sm">Add to Cart</button>
                </div>
              </div>
            </div>
          </div>

          <div class="col-lg-3 col-md-6">
            <div class="card-3d-tilt">
              <div class="card-body">
                <img
                  src="https://picsum.photos/seed/product3/300/200.jpg"
                  class="card-img-top"
                  alt="Product"
                />
                <h5 class="card-title mt-3">Wireless Speaker</h5>
                <p class="card-text">Portable speaker with amazing bass</p>
                <div class="d-flex justify-content-between align-items-center">
                  <span class="price">$149</span>
                  <button class="btn btn-primary btn-sm">Add to Cart</button>
                </div>
              </div>
            </div>
          </div>

          <div class="col-lg-3 col-md-6">
            <div class="card-3d-tilt">
              <div class="card-body">
                <img
                  src="https://picsum.photos/seed/product4/300/200.jpg"
                  class="card-img-top"
                  alt="Product"
                />
                <h5 class="card-title mt-3">Gaming Mouse</h5>
                <p class="card-text">Precision gaming with RGB lighting</p>
                <div class="d-flex justify-content-between align-items-center">
                  <span class="price">$89</span>
                  <button class="btn btn-primary btn-sm">Add to Cart</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cards;
