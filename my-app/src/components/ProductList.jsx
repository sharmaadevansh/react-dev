import { Link } from 'react-router-dom'
import { products } from '../data/productsData'

const ProductList = () => {
  return (
    <section className="page">
      <h1>Product Catalog</h1>
      <p>Click on any product to dynamically view its detailed specs via <code>/products/:id</code>.</p>

      <div className="products-grid">
        {products.map((product) => (
          <article className="product-card" key={product.id}>
            <div className="product-card-top">
              <span className="category-tag">{product.category}</span>
              <span className="rating-badge">&#9733; {product.rating}</span>
            </div>
            <h2>{product.name}</h2>
            <p className="product-brand">Brand: <strong>{product.brand}</strong></p>
            <p className="product-desc">{product.description.slice(0, 85)}...</p>
            <div className="product-card-footer">
              <span className="product-price">{product.price}</span>
              <Link to={`/products/${product.id}`} className="view-product-btn">
                View Details &rarr;
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ProductList
