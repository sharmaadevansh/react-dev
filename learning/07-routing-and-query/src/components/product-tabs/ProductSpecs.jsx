import { useOutletContext } from 'react-router-dom'

const ProductSpecs = () => {
  const { product } = useOutletContext()

  return (
    <div className="tab-pane">
      <h3>Technical Specifications</h3>
      <ul className="specs-list">
        {product.specs.map((spec, index) => (
          <li key={index} className="spec-item">
            <span className="spec-bullet">&bull;</span> {spec}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ProductSpecs
