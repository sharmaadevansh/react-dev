import { useOutletContext } from 'react-router-dom'

const ProductOverview = () => {
  // Access data passed from the parent's <Outlet context={{ product }} />
  const { product } = useOutletContext()

  return (
    <div className="tab-pane">
      <h3>Product Overview</h3>
      <p className="overview-text">{product.description}</p>

      <div className="overview-highlights">
        <div className="highlight-item">
          <strong>Category:</strong> {product.category}
        </div>
        <div className="highlight-item">
          <strong>Manufacturer:</strong> {product.brand}
        </div>
        <div className="highlight-item">
          <strong>Average Rating:</strong> &#9733; {product.rating} / 5.0
        </div>
        <div className="highlight-item">

          <strong>In Stock:</strong> Ready for express dispatch
        </div>
      </div>
    </div>
  )
}

export default ProductOverview
