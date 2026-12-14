import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { getProductById } from "../api/products";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function ProductDetailsPage() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    let ignore = false;

    async function loadProduct() {
      try {
        const data = await getProductById(id);
        if (!ignore) setProduct(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadProduct();

    return () => {
      ignore = true;
    };
  }, [id, retryCount]);

  function handleRetry() {
    setLoading(true);
    setError(null);
    setRetryCount((count) => count + 1);
  }

  return (
    <main className="container">
      <Link to="/" className="back-link">
        ← Back to products
      </Link>

      {loading && <Loader text="Loading product..." />}

      {error === "Not found" && (
        <ErrorMessage message={`We couldn't find a product with id "${id}".`} />
      )}

      {error && error !== "Not found" && (
        <ErrorMessage message={error} onRetry={handleRetry} />
      )}

      {!loading && !error && product && (
        <article className="product-details">
          <div className="product-details-image">
            <img src={product.image} alt={product.title} />
          </div>

          <div className="product-details-info">
            <span className="product-category">{product.category}</span>
            <h1>{product.title}</h1>
            <p className="product-details-rating">
              ★ {product.rating.rate} <span>({product.rating.count} reviews)</span>
            </p>
            <p className="product-details-price">${product.price.toFixed(2)}</p>
            <p className="product-details-description">{product.description}</p>
          </div>
        </article>
      )}
    </main>
  );
}

export default ProductDetailsPage;
