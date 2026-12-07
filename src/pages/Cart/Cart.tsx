
import { Link } from "react-router";
import { useCart } from "../../context/CartContext";
import "./Cart.css";

function Cart() {
  const { cartItems, updateQuantity, removeFromCart } = useCart();

  const subtotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  const formatPrice = (price: number) =>
    `LKR ${price.toLocaleString("en-LK")}`;

  if (cartItems.length === 0) {
    return (
      <main className="cart-page">
        <div className="cart-empty">
          <h1>Your shopping cart is empty</h1>
          <p>Looks like you haven't added anything to your cart yet.</p>

          <Link to="/products" className="continue-shopping-btn">
            Explore Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <div className="cart-container">
        <div className="cart-header">
          <div>
            <span className="cart-eyebrow">YOUR SHOPPING BAG</span>
            <h1>Shopping Cart</h1>
          </div>

          <span className="cart-item-count">
            {cartItems.length} {cartItems.length === 1 ? "item" : "items"}
          </span>
        </div>

        <div className="cart-layout">
          <section className="cart-items">
            {cartItems.map((item) => (
              <article className="cart-item" key={item.product.id}>
                <Link to={`/products/${item.product.id}`}>
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="cart-item-image"
                  />
                </Link>

                <div className="cart-item-details">
                  <span className="cart-item-category">
                    {item.product.category}
                  </span>

                  <Link
                    to={`/products/${item.product.id}`}
                    className="cart-item-name"
                  >
                    {item.product.name}
                  </Link>

                  <strong className="cart-item-price">
                    {formatPrice(item.product.price)}
                  </strong>

                  <div className="cart-item-actions">
                    <div className="quantity-control">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.quantity - 1
                          )
                        }
                        disabled={item.quantity <= 1}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.quantity + 1
                          )
                        }
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="remove-item-btn"
                      onClick={() => removeFromCart(item.product.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <strong className="cart-item-total">
                  {formatPrice(item.product.price * item.quantity)}
                </strong>
              </article>
            ))}

            <Link to="/products" className="back-to-products">
              ← Continue Shopping
            </Link>
          </section>

          <aside className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>

            <div className="summary-divider" />

            <div className="summary-row summary-total">
              <strong>Total</strong>
              <strong>{formatPrice(subtotal)}</strong>
            </div>

            <button
              type="button"
              className="checkout-btn"
              disabled
              title="Checkout will be implemented later"
            >
              Proceed to Checkout
            </button>

            <p className="checkout-note">
              Checkout functionality will be added in a later phase.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default Cart;
