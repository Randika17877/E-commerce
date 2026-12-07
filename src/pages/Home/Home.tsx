
import { Link } from "react-router";
import ProductCard from "../../components/products/productCard";
import { products } from "../../data/products";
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
    description: "Style that speaks for you",
    symbol: "✳",
  },
  {
    id: 3,
    name: "Accessories",
    description: "Complete your everyday look",
    symbol: "◇",
  },
];

function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <main className="home-page">

      {/* Announcement */}
      <div className="announcement-bar">
        Discover something new. Explore our latest collection.
        <Link to="/products">Shop now →</Link>
      </div>

      {/* Hero */}
      <section className="home-hero">
        <div className="hero-content">
          <span className="home-eyebrow">
            YOUR EVERYDAY SHOPPING DESTINATION
          </span>

          <h1>
            Find what you love.
            <br />
            <span>Love what you find.</span>
          </h1>

          <p>
            Explore a carefully selected collection of technology,
            fashion and everyday essentials. Great finds are just
            a few clicks away.
          </p>

          <div className="hero-actions">
            <Link to="/products" className="primary-button">
              Shop collection <span>→</span>
            </Link>

            <Link to="/products" className="text-button">
              Explore products
            </Link>
          </div>

          <div className="hero-note">
            <span>✦</span>
            Discover products for your everyday life
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200"
            alt="Modern shopping and retail collection"
          />

          <div className="hero-image-caption">
            <span>THE NEW COLLECTION</span>
            <strong>Everyday essentials, redefined.</strong>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="home-section">
        <div className="home-section-heading">
          <div>
            <span className="home-eyebrow">FIND YOUR INTEREST</span>
            <h2>Explore categories</h2>
            <p>Discover something for every part of your life.</p>
          </div>

          <Link to="/products" className="view-all-link">
            All products →
          </Link>
        </div>

        <div className="home-category-grid">
          {categories.map((category) => (
            <Link
              to="/products"
              className="home-category-card"
              key={category.id}
            >
              <span className="home-category-symbol">
                {category.symbol}
              </span>

              <div>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </div>

              <span className="category-card-arrow">↗</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="home-section featured-section">
        <div className="home-section-heading">
          <div>
            <span className="home-eyebrow">HANDPICKED FOR YOU</span>
            <h2>Featured products</h2>
            <p>Some of our favourite picks, all in one place.</p>
          </div>

          <Link to="/products" className="view-all-link">
            View all products →
          </Link>
        </div>

        <div className="home-product-grid">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </section>

      {/* Promotion */}
      <section className="home-promotion">
        <div className="promotion-content">
          <span className="home-eyebrow">
            YOUR NEXT GREAT FIND
          </span>

          <h2>
            Better choices.
            <br />
            Everyday value.
          </h2>

          <p>
            From useful technology to everyday essentials,
            discover products that make life a little better.
          </p>

          <Link to="/products" className="promotion-button">
            Start shopping →
          </Link>
        </div>

        <div className="promotion-decoration">
          <span>SHOP</span>
          <strong>MORE.</strong>
          <span>LIVE BETTER.</span>
        </div>
      </section>

      {/* Shopping Benefits */}
      <section className="home-benefits">
        <div className="benefit-item">
          <span>01</span>
          <div>
            <h3>Carefully selected</h3>
            <p>Products worth discovering.</p>
          </div>
        </div>

        <div className="benefit-item">
          <span>02</span>
          <div>
            <h3>Simple shopping</h3>
            <p>A clean and easy shopping experience.</p>
          </div>
        </div>

        <div className="benefit-item">
          <span>03</span>
          <div>
            <h3>Everyday essentials</h3>
            <p>Find useful things in one place.</p>
          </div>
        </div>
      </section>

    </main>
  );
}

export default Home;