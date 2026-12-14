import { Link } from "react-router";

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-card-link">
        <div className="product-image-wrap">
          <img
            className="product-image"
            src={product.image}
            alt={product.title}
            loading="lazy"
          />
        </div>

        <div className="product-info">
          <span className="product-category">{product.category}</span>
          <h2 className="product-title">{product.title}</h2>
          <p className="product-description">{product.description}</p>
          <p className="product-price">${product.price.toFixed(2)}</p>
        </div>
      </Link>
    </article>
  );
}

export default ProductCard;
