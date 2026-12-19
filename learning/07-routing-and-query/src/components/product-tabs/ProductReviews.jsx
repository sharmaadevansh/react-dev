import { useOutletContext } from 'react-router-dom'

const ProductReviews = () => {
  const { product } = useOutletContext()

  return (
    <div className="tab-pane">
      <div className="reviews-header">
        <h3>Verified Customer Reviews ({product.reviews.length})</h3>
        <span className="reviews-avg">&#9733; {product.rating} Overall</span>
      </div>

      <div className="reviews-list">
        {product.reviews.map((rev) => (
          <div key={rev.id} className="review-card">
            <div className="review-top">
              <strong>{rev.author}</strong>
              <span className="review-stars">&#9733; {rev.rating}</span>
            </div>
            <p className="review-comment">"{rev.comment}"</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductReviews
