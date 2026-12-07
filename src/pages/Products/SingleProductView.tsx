
import { useState } from "react";
import { Link, useParams } from "react-router";
import { products } from "../../data/products";
import "./SingleProductView.css";

function SingleProductView() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [quantity, setQuantity] = useState(1);

  // Product not found
  if (!product) {
    return (
      <main className="single-product-page">
        <div className="product-not-found">
          <h1>Product not found</h1>
          <p>Sorry, we couldn't find the product you're looking for.</p>
          <Link to="/products" className="back-to-products">
            Back to Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="single-product-page">
      <div className="single-product-container">

        {/* Breadcrumb */}
        <nav className="product-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/products">Products</Link>
          <span>/</span>
          <span>{product.name}</span>
        </nav>

        {/* Product Details */}
        <section className="single-product-content">

          {/* Product Image */}
          <div className="single-product-image">
            <img
              src={product.image}
              alt={product.name}
            />

            {product.label && (
              <span className="single-product-label">
                {product.label}
              </span>
            )}
          </div>

          {/* Product Information */}
          <div className="single-product-info">

            <span className="single-product-category">
              {product.category}
            </span>

            <h1>{product.name}</h1>

            <p className="single-product-description">
              {product.description}
            </p>

            <div className="single-product-price">
              LKR {product.price.toLocaleString("en-LK")}
            </div>

            <div className="product-divider" />

            {/* Quantity Selector */}
            <div className="quantity-section">
              <label htmlFor="product-quantity">
                Quantity
              </label>

              <div className="quantity-control">
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((current) => Math.max(1, current - 1))
                  }
                  disabled={quantity === 1}
                  aria-label="Decrease quantity"
                >
                  −
                </button>

                <input
                  id="product-quantity"
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(event) => {
                    const value = Number(event.target.value);

                    if (Number.isInteger(value) && value >= 1) {
                      setQuantity(value);
                    }
                  }}
                />

                <button
                  type="button"
                  onClick={() =>
                    setQuantity((current) => current + 1)
                  }
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            {/* Purchase Actions */}
            <div className="single-product-actions">
              <button
                type="button"
                className="add-to-cart-button"
                disabled
                title="Shopping cart functionality is coming next"
              >
                Add to Cart
              </button>

              <Link
                to="/products"
                className="continue-shopping-button"
              >
                Continue Shopping
              </Link>
            </div>

            <div className="product-extra-info">
              <p>
                <strong>Category:</strong> {product.category}
              </p>

              <p>
                <strong>Product ID:</strong> {product.id}
              </p>
            </div>

          </div>
        </section>
      </div>
    </main>
  );
}

export default SingleProductView;
