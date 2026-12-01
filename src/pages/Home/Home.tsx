
import { Link } from "react-router";
import "./Home.css";

const categories = [
  {
    id: 1,
    name: "Electronics",
    description: "Technology for everyday life",
    symbol: "⌁",
  },
  {
    id: 2,
    name: "Fashion",
    description: "Discover your personal style",
    symbol: "✳",
  },
  {
    id: 3,
    name: "Accessories",
    description: "The finishing touches",
    symbol: "◇",
  },
];

const featuredProducts = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 12500,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
    label: "Popular",
  },
  {
    id: 2,
    name: "Classic Wristwatch",
    category: "Accessories",
    price: 8900,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
    label: "New",
  },
  {
    id: 3,
    name: "Casual Sneakers",
    category: "Fashion",
    price: 10500,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
    label: "Popular",
  },
  {
    id: 4,
    name: "Minimal Backpack",
    category: "Accessories",
    price: 6500,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700",
    label: "New",
  },
];

function Home() {
  return (
    <main className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-eyebrow">
            DISCOVER YOUR NEXT FAVOURITE
          </span>

          <h1>
            Shopping made
            <br />
            <span>simple.</span>
          </h1>

          <p>
            Discover products you'll love. Explore our collection
            of everyday essentials, technology and accessories.
          </p>

          <div className="hero-actions">
            <Link to="/products" className="hero-button">
              Explore Collection <span>→</span>
            </Link>

            <a href="#categories" className="hero-secondary-link">
              Browse categories
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-decoration hero-decoration-one" />
          <div className="hero-decoration hero-decoration-two" />

          <div className="hero-message">
            <span>THE EVERYDAY EDIT</span>
            <h2>Find your<br />new essentials.</h2>
            <p>Thoughtfully selected. Made for you.</p>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="home-section" id="categories">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">EXPLORE</span>
            <h2>Shop by category</h2>
          </div>

          <Link to="/products" className="section-link">
            View all <span>→</span>
          </Link>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <Link
              to="/products"
              className="category-card"
              key={category.id}
            >
              <span className="category-symbol">
                {category.symbol}
              </span>

              <div>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </div>

              <span className="category-arrow">↗</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="home-section featured-section" id="featured">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">OUR SELECTION</span>
            <h2>Featured products</h2>
          </div>

          <Link to="/products" className="section-link">
            View all products <span>→</span>
          </Link>
        </div>

        <div className="product-grid">
          {featuredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image-wrapper">
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                  loading="lazy"
                />

                <span className="product-label">
                  {product.label}
                </span>
              </div>

              <div className="product-information">
                <span className="product-category">
                  {product.category}
                </span>

                <h3>{product.name}</h3>

                <p className="product-price">
                  LKR {product.price.toLocaleString("en-LK")}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Promotional Section */}
      <section className="promotion-section">
        <div>
          <span className="section-eyebrow">A BETTER WAY TO SHOP</span>
          <h2>Good finds.<br />Great everyday prices.</h2>
          <p>
            Explore our collection and discover something
            worth adding to your everyday life.
          </p>
        </div>

        <Link to="/products" className="promotion-button">
          Start exploring <span>→</span>
        </Link>
      </section>
    </main>
  );
}

export default Home;