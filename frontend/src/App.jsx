import { useMemo, useState } from 'react'
import './App.css'

const products = [
  {
    id: 1,
    name: 'Sculpted ceramic vase',
    category: 'Home',
    price: 42,
    label: 'BESTSELLER',
    image:
      'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=800&q=85',
    tone: 'sand',
  },
  {
    id: 2,
    name: 'Everyday linen tote',
    category: 'Accessories',
    price: 34,
    label: 'JUST IN',
    image:
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=85',
    tone: 'olive',
  },
  {
    id: 3,
    name: 'Sunday morning candle',
    category: 'Wellness',
    price: 28,
    label: '',
    image:
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=85',
    tone: 'rose',
  },
  {
    id: 4,
    name: 'Soft ribbed throw',
    category: 'Home',
    price: 68,
    label: 'LOW STOCK',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=85',
    tone: 'blue',
  },
  {
    id: 5,
    name: 'Little moments journal',
    category: 'Wellness',
    price: 22,
    label: '',
    image:
      'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=800&q=85',
    tone: 'rose',
  },
  {
    id: 6,
    name: 'The weekend mug',
    category: 'Home',
    price: 26,
    label: '',
    image:
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=85',
    tone: 'sand',
  },
  {
    id: 7,
    name: 'Market day basket',
    category: 'Accessories',
    price: 54,
    label: 'BESTSELLER',
    image:
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=800&q=85',
    tone: 'olive',
  },
  {
    id: 8,
    name: 'Slow down bath soak',
    category: 'Wellness',
    price: 30,
    label: '',
    image:
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=85',
    tone: 'blue',
  },
]

const categories = ['All things', 'Home', 'Accessories', 'Wellness']

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 8h14l1 13H4L5 8Z" />
      <path d="M9 9V6a3 3 0 0 1 6 0v3" />
    </svg>
  )
}

function App() {
  const [category, setCategory] = useState('All things')
  const [query, setQuery] = useState('')
  const [cart, setCart] = useState({})
  const [cartOpen, setCartOpen] = useState(false)
  const [favorites, setFavorites] = useState([])

  const visibleProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesCategory =
          category === 'All things' || product.category === category
        const matchesQuery = product.name.toLowerCase().includes(query.toLowerCase())
        return matchesCategory && matchesQuery
      }),
    [category, query],
  )

  const cartItems = products.filter((product) => cart[product.id])
  const itemCount = Object.values(cart).reduce((total, count) => total + count, 0)
  const subtotal = cartItems.reduce(
    (total, product) => total + product.price * cart[product.id],
    0,
  )

  function addToCart(productId) {
    setCart((current) => ({ ...current, [productId]: (current[productId] || 0) + 1 }))
  }

  function changeQuantity(productId, amount) {
    setCart((current) => {
      const quantity = (current[productId] || 0) + amount
      if (quantity <= 0) {
        const next = { ...current }
        delete next[productId]
        return next
      }
      return { ...current, [productId]: quantity }
    })
  }

  function toggleFavorite(productId) {
    setFavorites((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId],
    )
  }

  return (
    <div className="shop">
      <div className="announcement">
        A little something for your everyday <span>✳</span> Free shipping on orders $75+
      </div>

      <header className="site-header">
        <a className="brand" href="#" aria-label="Morrow home">
          <span className="brand-mark">m.</span>
          <span>morrow</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#shop">Shop all</a>
          <a href="#shop">Home</a>
          <a href="#shop">Accessories</a>
          <a href="#shop">Wellness</a>
          <a href="#story">Our little story</a>
        </nav>
        <div className="header-actions">
          <label className="search-box">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.8" cy="10.8" r="6.3" />
              <path d="m16 16 4 4" />
            </svg>
            <input
              aria-label="Search products"
              placeholder="Search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <button
            className="cart-button"
            type="button"
            aria-label={`Open shopping bag, ${itemCount} items`}
            onClick={() => setCartOpen(true)}
          >
            <BagIcon />
            <span>Bag</span>
            <span className="cart-count">{itemCount}</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span /> LITTLE THINGS, WELL MADE</p>
            <h1 id="hero-title">Make room for<br />the <em>everyday</em> good.</h1>
            <p className="hero-description">
              Thoughtful things for slower mornings, softer spaces, and all the
              lovely in-between.
            </p>
            <a className="primary-link" href="#shop">
              Find your something <span aria-hidden="true">↗</span>
            </a>
            <div className="hero-note">
              <span className="note-stars">✳ ✳ ✳</span>
              <span>Made to be kept.<br />Loved a little more each day.</span>
            </div>
          </div>
          <div className="hero-photo">
            <img
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=90"
              alt="Warm, sunlit living space with natural textures"
            />
            <div className="photo-caption"><span>01 / 04</span> THE SLOW LIVING EDIT</div>
            <div className="hero-sticker">GOOD<br />THINGS<br /><span>inside</span></div>
          </div>
        </section>

        <section className="promise-row" aria-label="Shopping benefits">
          <p><span>✳</span> Small-batch & thoughtful</p>
          <p><span>♡</span> Made for real life</p>
          <p><span>↗</span> A little joy, delivered</p>
        </section>

        <section className="product-section" id="shop">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A FEW OF OUR FAVORITES</p>
              <h2>Good things, <em>found.</em></h2>
            </div>
            <a className="text-link" href="#shop">See everything <span>↗</span></a>
          </div>

          <div className="shop-toolbar">
            <div className="category-tabs" role="group" aria-label="Filter products by category">
              {categories.map((item) => (
                <button
                  className={category === item ? 'category-tab active' : 'category-tab'}
                  key={item}
                  type="button"
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <span className="result-count">{visibleProducts.length} lovely finds</span>
          </div>

          {visibleProducts.length > 0 ? (
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <article className="product-card" key={product.id}>
                  <div className={`product-image ${product.tone}`}>
                    {product.label && <span className="product-label">{product.label}</span>}
                    <button
                      className={favorites.includes(product.id) ? 'favorite-button favorited' : 'favorite-button'}
                      type="button"
                      aria-label={favorites.includes(product.id) ? `Remove ${product.name} from favorites` : `Add ${product.name} to favorites`}
                      aria-pressed={favorites.includes(product.id)}
                      onClick={() => toggleFavorite(product.id)}
                    >
                      {favorites.includes(product.id) ? '♥' : '♡'}
                    </button>
                    <img src={product.image} alt={product.name} loading="lazy" />
                    <button className="quick-add" type="button" onClick={() => addToCart(product.id)}>
                      Add to bag <span>+</span>
                    </button>
                  </div>
                  <div className="product-info">
                    <div><h3>{product.name}</h3><span>{product.category}</span></div>
                    <p>${product.price}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="empty-search">No little treasures found. Try another search.</p>
          )}
        </section>

        <section className="story-banner" id="story">
          <span className="story-flower">✳</span>
          <div>
            <p className="eyebrow">A NOTE FROM US</p>
            <h2>Less rush. More <em>meaning.</em></h2>
            <p>We believe the things you live with should make ordinary days feel a little more lovely.</p>
          </div>
          <a href="#shop" className="story-link">A bit about Morrow <span>↗</span></a>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#" aria-label="Morrow home"><span className="brand-mark">m.</span><span>morrow</span></a>
        <p>For all the days that make a life.</p>
        <span>© 2025 Morrow Goods</span>
      </footer>

      {cartOpen && (
        <div className="cart-backdrop" onClick={() => setCartOpen(false)}>
          <aside
            className="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="drawer-heading">
              <div><p className="eyebrow">YOUR LITTLE FINDS</p><h2 id="cart-title">Your bag <span>({itemCount})</span></h2></div>
              <button type="button" className="close-drawer" aria-label="Close shopping bag" onClick={() => setCartOpen(false)}>×</button>
            </div>
            {cartItems.length ? (
              <>
                <div className="drawer-items">
                  {cartItems.map((product) => (
                    <div className="drawer-item" key={product.id}>
                      <img src={product.image} alt="" />
                      <div className="drawer-item-copy"><h3>{product.name}</h3><p>${product.price}</p><div className="quantity-control">
                        <button type="button" aria-label={`Decrease ${product.name} quantity`} onClick={() => changeQuantity(product.id, -1)}>−</button>
                        <span>{cart[product.id]}</span>
                        <button type="button" aria-label={`Increase ${product.name} quantity`} onClick={() => changeQuantity(product.id, 1)}>+</button>
                      </div></div>
                    </div>
                  ))}
                </div>
                <div className="drawer-total"><p><span>Subtotal</span><strong>${subtotal.toFixed(2)}</strong></p><span className="shipping-note">Shipping calculated at checkout.</span><button type="button" className="checkout-button">Continue to checkout <span>↗</span></button></div>
              </>
            ) : (
              <div className="empty-cart"><span>♡</span><h3>Your bag is taking a little nap.</h3><p>Find something lovely to bring home.</p><button type="button" onClick={() => setCartOpen(false)}>Keep looking</button></div>
            )}
          </aside>
        </div>
      )}
    </div>
  )
}

export default App
