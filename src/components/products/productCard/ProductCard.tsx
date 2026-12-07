
import { Link } from "react-router";
import type { Product } from "../../../data/products";
import "./ProductCard.css";

interface ProductCardProps {    
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <Link
        to={`/products/${product.id}`}
        className="product-image-link"
      >
        <div className="product-image">
          <img src={product.image} alt={product.name} />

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
  );
}

export default ProductCard;
