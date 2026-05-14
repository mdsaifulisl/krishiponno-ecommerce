import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";
import ProductData from "../../../../data/product.json";

const FeaturedProducts = () => {
  const products = [...ProductData, ...ProductData];

  return (
    <section className="featured-products py-5">
      <div className="container">
        <div className="section-header d-flex flex-wrap gap-3 justify-content-between align-items-end mb-2">
          <div>
            <h2 className="section-title">সেরা অফার ও পণ্য</h2>

            <div className="title-underline"></div>
          </div>

          <Link
            to="/products"
            className="btn-accent-kb d-flex align-items-center gap-2"
          >
            <FaArrowRight /> সবগুলো দেখুন
          </Link>
        </div>

        <div className="product-scroll-container">
          <div className="scroll-wrapper">
            {products.map((product, index) => (
              <Link
                to={`/product/${product.slug}`}
                className="product-link"
                key={`${product.id}-${index}`}
              >
                <div className="home-product-card">
                  <div className="card-header">
                    <img
                      src={product.image[0]}
                      alt={product.name}
                      className="card-img-top"
                    />
                  </div>
                  <div className="home-card-body p-2">
                    <h6 className="card-product-name">
                      {product.name.length > 30
                        ? product.name.slice(0, 30) + "..."
                        : product.name}
                    </h6>
                    <div className="card-price-info">
                      <span className="card-price">৳ {product.price}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
