import { Link, NavLink, Outlet, useNavigate, useParams } from 'react-router-dom'
import { products } from '../data/productsData'

const Product = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const product = products.find((item) => item.id === id)

  if (!product) {
    return (
      <section className="page product-detail-page">
        <div className="not-found-card">
          <h1>Product Not Found</h1>
          <p>No product exists with ID: <code>{id}</code></p>
          <div className="action-buttons">
            <button className="back-btn" onClick={() => navigate('/products')}>
              &larr; Back to Catalog
            </button>
            <Link to="/products/1" className="pill-link">
              View Product #1
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="page product-detail-page">
      <div className="product-header-bar">
        <button className="back-btn" onClick={() => navigate('/products')}>
          &larr; Back to Products
        </button>
        <span className="route-badge">
          Parent Route: <code>/products/{id}</code>
        </span>
      </div>

      <div className="product-detail-card">
        {/* Persistent Parent Header Info */}
        <div className="product-detail-header">
          <div>
            <span className="category-tag">{product.category}</span>
            <h1>{product.name}</h1>
            <p className="product-brand-large">Brand: {product.brand}</p>
          </div>
          <div className="price-rating-box">
            <div className="detail-price">{product.price}</div>
            <div className="detail-rating">&#9733; {product.rating} / 5.0</div>
          </div>
        </div>

        {/* =========================================
            Nested Navigation Sub-Tabs
            Relative paths automatically resolve to:
            ""        -> /products/:id (Index Route)
            "specs"   -> /products/:id/specs
            "reviews" -> /products/:id/reviews
           ========================================= */}
        <nav className="nested-tabs-nav" aria-label="Product Sections">
          <NavLink to="" end className={({ isActive }) => (isActive ? 'tab-btn active-tab' : 'tab-btn')}>
            Overview
          </NavLink>
          <NavLink to="specs" className={({ isActive }) => (isActive ? 'tab-btn active-tab' : 'tab-btn')}>
            Specifications
          </NavLink>
          <NavLink to="reviews" className={({ isActive }) => (isActive ? 'tab-btn active-tab' : 'tab-btn')}>
            Reviews ({product.reviews.length})
          </NavLink>
        </nav>

        {/* =========================================
            <Outlet />
            This is the placeholder where nested child
            routes render inside this parent element!
           ========================================= */}
        <div className="nested-outlet-container">
          <Outlet context={{ product }} />
        </div>
      </div>

      {/* Quick switcher to test other dynamic product routes */}
      <div className="dynamic-switcher">
        <h3>Switch to another product:</h3>
        <div className="switcher-links">
          {products.map((p) => (
            <Link
              key={p.id}
              to={`/products/${p.id}`}
              className={`switcher-pill ${p.id === id ? 'active-pill' : ''}`}
            >
              {p.name} ({p.category})
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Product
