import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch products from MySQL through backend API
  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("Error:", err);
        setError("Unable to load products. Please check backend server.");
        setLoading(false);
      });
  }, []);

  // Add product to cart
  const addToCart = (product) => {
    setCart((oldCart) => {
      const existing = oldCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return oldCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...oldCart,
        { ...product, quantity: 1 }
      ];
    });
  };

  // Search products
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  // Cart calculations
  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  return (
    <div className="app">

      <nav className="navbar">
        <h1>CloudKart</h1>

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="cart-count">
          🛒 Cart ({cartCount})
        </div>
      </nav>

      <section className="hero">
        <h2>Welcome to CloudKart</h2>
        <p>Everything you need, delivered to your doorstep.</p>

        <button
          onClick={() =>
            document.getElementById("products").scrollIntoView({
              behavior: "smooth"
            })
          }
        >
          Shop Now
        </button>
      </section>

      <main id="products">
        <h2>Our Products</h2>

        {loading && <p>Loading products...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <div className="product-card" key={product.id}>

                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <p>
                  Price: ₹{Number(product.price).toLocaleString("en-IN")}
                </p>

                <p>Available Stock: {product.stock}</p>

                <button
                  onClick={() => addToCart(product)}
                  disabled={product.stock <= 0}
                >
                  {product.stock <= 0 ? "Out of Stock" : "Add to Cart"}
                </button>

              </div>
            ))}
          </div>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <p>No products found.</p>
        )}

        <section className="cart-section">
          <h2>Shopping Cart</h2>

          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            cart.map((item) => (
              <p key={item.id}>
                {item.name} × {item.quantity} = ₹
                {(Number(item.price) * item.quantity).toLocaleString("en-IN")}
              </p>
            ))
          )}

          <h3>
            Total: ₹{total.toLocaleString("en-IN")}
          </h3>
        </section>
      </main>

      <footer>
        <p>© 2026 CloudKart. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;