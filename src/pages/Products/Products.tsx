
import { useMemo, useState } from "react";
import { Link } from "react-router";
import { products } from "../../data/products";
import "./Products.css";

function Products() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search by product name
    if (search.trim()) {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Filter by category
    if (category !== "All") {
      result = result.filter(
        (product) => product.category === category
      );
    }

    // Sort products
    if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [search, category, sort]);

  return (
    <main className="products-page">
      <div className="products-container">

        {/* Page heading */}
        <section className="products-heading">
          <div>
            <p className="products-breadcrumb">
              <Link to="/">Home</Link> / Products
            </p>

            <h1>Our Products</h1>

            <p>
              Discover products selected for your everyday needs.
            </p>
          </div>
        </section>

        {/* Search and filters */}
        <section className="products-toolbar">

          <input
            type="search"
            placeholder="Search products..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search products"
          />

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            aria-label="Filter by category"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            aria-label="Sort products"
          >
            <option value="default">Default sorting</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>

        </section>

        {/* Product count */}
        <div className="products-results">
          <p>
            Showing <strong>{filteredProducts.length}</strong> products
          </p>
        </div>

        {/* Product grid */}
        {filteredProducts.length > 0 ? (
          <section className="products-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>

                <Link
                  to={`/products/${product.id}`}
                  className="product-image-link"
                >
                  <div className="product-image">
                    <img
                      src={product.image}
                      alt={product.name}
                    />

                    {product.label && (
                      <span className="product-label">
                        {product.label}
                      </span>
                    )}
                  </div>
                </Link>

                <div className="product-info">
                  <span className="product-category">
                    {product.category}
                  </span>

                  <h2>{product.name}</h2>

                  <p className="product-description">
                    {product.description}
                  </p>

                  <div className="product-card-bottom">
                    <strong>
                      LKR {product.price.toLocaleString("en-LK")}
                    </strong>

                    <Link
                      to={`/products/${product.id}`}
                      className="view-product-btn"
                    >
                      View
                    </Link>
                  </div>
                </div>

              </article>
            ))}
          </section>
        ) : (
          <div className="no-products">
            <h2>No products found</h2>
            <p>Try changing your search or category filter.</p>

            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
                setSort("default");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}

      </div>
    </main>
  );
}

export default Products;