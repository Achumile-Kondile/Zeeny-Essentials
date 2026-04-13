import React, { useState, useEffect } from 'react';
import './App.css';
import logo from './images/ZEENY LOGO.jpeg';
import ProductCard from './components/ProductCard';
import { products } from './productsData';

function App() {
  // --- STATES ---
  const [view, setView] = useState('home'); 
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [showToast, setShowToast] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Load cart from LocalStorage on startup
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('zeeny_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Auto-scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  // Save cart to LocalStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('zeeny_cart', JSON.stringify(cart));
  }, [cart]);

  // --- CALCULATIONS ---
  const totalItemsInCart = cart.reduce((acc, item) => acc + item.quantity, 0);
  const grandTotal = cart.reduce((acc, item) => acc + (Number(item.price) * item.quantity), 0);

  // --- LOGIC HANDLERS ---
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter((item) => item.id !== productId));
  };

  const sendToWhatsApp = () => {
    if (cart.length === 0) return alert("Your cart is empty! 🌿");
    
    const itemLines = cart.map(item => 
      `- ${item.quantity} x ${item.name} (R${item.price} each)`
    ).join('\n');
    
    const message = `Hello Zeeny Essentials! 🌿\n\nI'd like to order:\n${itemLines}\n\n*Subtotal: R${grandTotal}*\n\nPlease let me know the total including delivery!`;
    window.open(`https://wa.me/27721181526?text=${encodeURIComponent(message)}`, '_blank');
  };

  const sendEmailOrder = () => {
    if (cart.length === 0) return alert("Your cart is empty! 🌿");
    const itemLines = cart.map(item => `- ${item.quantity} x ${item.name} (R${item.price} each)`).join('%0D%0A');
    const subject = encodeURIComponent("New Order - Zeeny Essentials");
    const body = `Hello Zeeny Essentials! 🌿%0D%0AI would like to place an order for:%0D%0A${itemLines}%0D%0A%0D%0A*Subtotal: R${grandTotal}*%0D%0APlease contact me for delivery details!`;
    window.location.href = `mailto:akonancinitwa@yahoo.com?subject=${subject}&body=${body}`;
  };

  const filteredProducts = products.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="App">
      {showToast && <div className="toast-notification">Added to cart! 🌿</div>}

      <nav className="navbar">
        <div className="logo-area" onClick={() => { setView('home'); setMenuOpen(false); }}>
          <img src={logo} alt="Zeeny Logo" className="logo-img" />
          <span className="brand-name">Zeeny Essentials</span>
        </div>

        <div className="nav-controls-mobile">
          <div className="cart-icon-wrapper" onClick={() => { setView('cart'); setMenuOpen(false); }}>
            🛒 <span className="cart-count-badge">{totalItemsInCart}</span>
          </div>

          <div className={`hamburger-toggle ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
            <div className="bar1"></div>
            <div className="bar2"></div>
            <div className="bar3"></div>
          </div>
        </div>

        <ul className={`nav-links ${menuOpen ? 'nav-active' : ''}`}>
          <li onClick={() => { setView('home'); setMenuOpen(false); }} className={view === 'home' ? 'active' : ''}>Home</li>
          <li onClick={() => { setView('products'); setMenuOpen(false); }} className={view === 'products' ? 'active' : ''}>Shop</li>
          <li onClick={() => { setView('about'); setMenuOpen(false); }} className={view === 'about' ? 'active' : ''}>About</li>
        </ul>
      </nav>

      <main className="content-area">
        {/* VIEW: HOME */}
        {view === 'home' && (
          <header className="hero fade-in">
            <div className="hero-content">
              <span className="tagline">Premium Natural Wellness</span>
              <h1>Elevate Your Health <br/> Naturally 🌿</h1>
              <p>Your trusted source for 35+ premium herbs, seeds, and organic superfoods.</p>
              <div className="hero-btns">
                <button className="main-btn" onClick={() => setView('products')}>Shop Catalog</button>
                <button className="secondary-btn" onClick={() => setView('about')}>Our Story</button>
              </div>
            </div>
          </header>
        )}

        {/* VIEW: PRODUCTS */}
        {view === 'products' && (
          <section className="product-page fade-in">
            <div className="page-header">
              <h2>Our Collection</h2>
              <div className="search-container">
                <input 
                  type="text" 
                  placeholder="Search herbs..." 
                  className="search-input"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="category-tabs">
                {["All", "Superfoods", "Teas", "Seeds", "Fitness"].map(cat => (
                  <button 
                    key={cat}
                    className={activeCategory === cat ? "tab active" : "tab"}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="product-grid">
              {filteredProducts.map((item) => (
                <ProductCard key={item.id} {...item} onAdd={() => addToCart(item)} />
              ))}
            </div>
          </section>
        )}

        {/* VIEW: MODERN CART */}
        {view === 'cart' && (
          <section className="cart-page fade-in">
            <div className="cart-header-modern">
              <h1>Your Basket</h1>
              <p>Review items before checking out</p>
            </div>

            {cart.length > 0 ? (
              <div className="modern-cart-layout">
                <div className="cart-items-column">
                  {cart.map((item) => (
                    <div key={item.id} className="modern-cart-card">
                      <div className="cart-card-img">
                        <img src={item.image} alt={item.name} style={{width: '60px', borderRadius: '8px'}} />
                      </div>
                      <div className="cart-card-details">
                        <h4>{item.name}</h4>
                        <span className="item-tag">Qty: {item.quantity} | R{item.price} each</span>
                      </div>
                      <button className="delete-icon-btn" onClick={() => removeFromCart(item.id)}>🗑️</button>
                    </div>
                  ))}
                </div>

                <div className="cart-summary-sticky">
                  <div className="summary-box">
                    <h3>Order Summary</h3>
                    <div className="summary-line">
                      <span>Total Items</span>
                      <span>{totalItemsInCart}</span>
                    </div>
                    <div className="summary-line">
                      <span>Subtotal</span>
                      <span style={{fontWeight: 'bold', color: '#2e7d32'}}>R{grandTotal}</span>
                    </div>
                    <p style={{fontSize: '0.8rem', color: '#666', marginTop: '10px'}}>* Delivery fee will be calculated on WhatsApp</p>
                    <hr />
                    <button className="whatsapp-checkout-btn" onClick={sendToWhatsApp}>
                      Confirm via WhatsApp 📲
                    </button>
                    <div className="checkout-divider"><span>OR</span></div>
                    <button className="email-checkout-btn" onClick={sendEmailOrder}>
                      Order via Email ✉️
                    </button>
                    <button className="back-to-shop-btn" onClick={() => setView('products')}>
                      Continue Shopping
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="empty-cart-state">
                <h2>Your basket is empty 🍃</h2>
                <button className="main-btn" onClick={() => setView('products')}>Browse Products</button>
              </div>
            )}
          </section>
        )}

        {/* VIEW: ABOUT (Your Original Content) */}
        {view === 'about' && (
          <section className="about-page fade-in">
            <div className="about-hero-modern">
              <span className="tagline">Our Philosophy</span>
              <h2>Pure Nutrition for <br/> Modern Living 🌿</h2>
            </div>

            <div className="about-container-modern">
              <div className="about-story-block">
                <div className="story-content">
                  <h3>Our Commitment to Quality</h3>
                  <p>
                    Zeeny Essentials was born from a simple realization: in a world of processed shortcuts, the most powerful healing still comes from unadulterated nature. 
                  </p>
                  <p>
                    We specialize in sourcing whole-food nutrition that remains as close to the earth as possible. By focusing on nutrient density and biological purity, we provide our community with the building blocks necessary for a high-vitality lifestyle.
                  </p>
                </div>
                <div className="story-image-placeholder">
                  Rooted in Nature
                </div>
              </div>

              <div className="values-grid-modern">
                <div className="value-card-modern">
                  <div className="v-icon">🧪</div>
                  <h4>Uncompromised Purity</h4>
                  <p>We reject the use of synthetic additives and fillers. Our focus is on 100% natural, raw ingredients that retain their full enzymatic and nutritional profiles.</p>
                </div>
                <div className="value-card-modern">
                  <div className="v-icon">🌍</div>
                  <h4>Ethical Sourcing</h4>
                  <p>Transparency is at the heart of what we do. We build relationships with growers who prioritize sustainable practices and seasonal excellence.</p>
                </div>
              </div>

              <div className="mission-highlight">
                <blockquote>
                  "To cultivate a healthier South Africa by making premium, plant-based wellness accessible, transparent, and simple for everyone."
                </blockquote>
                <p>— The Zeeny Team</p>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="main-footer">
        <p>&copy; 2026 Zeeny Essentials. Designed for Vitality.</p>
      </footer>

      {cart.length > 0 && view !== 'cart' && (
        <button className="floating-cart" onClick={() => setView('cart')}>
          Review Order ({totalItemsInCart} items - R{grandTotal})
        </button>
      )}
    </div>
  );
}

export default App;