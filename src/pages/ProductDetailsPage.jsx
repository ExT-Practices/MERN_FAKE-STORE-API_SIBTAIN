import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { getProductById } from "../api/products";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import PriceUpdateForm from "../components/PriceUpdateForm";
import DeleteProductButton from "../components/DeleteProductButton";

function ProductDetailsPage() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const [deletedProduct, setDeletedProduct] = useState(null);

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

  // PATCH only returns the changed fields, so merge them into the product we have
  function handlePriceUpdated(changes) {
    setProduct((prev) => ({ ...prev, ...changes }));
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

      {deletedProduct && (
        <div className="success-box">
          <h1>Product deleted</h1>
          <p>"{deletedProduct.title}" was deleted.</p>
          <p>Fake Store API doesn't really delete products, so it will still appear in the list.</p>
          <Link to="/" className="btn">
            Back to products
          </Link>
        </div>
      )}

      {!loading && !error && product && !deletedProduct && (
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

            <div className="product-manage">
              <PriceUpdateForm
                productId={product.id}
                currentPrice={product.price}
                onPriceUpdated={handlePriceUpdated}
              />

              <div className="product-actions">
                <Link to={`/products/${product.id}/edit`} className="btn">
                  Edit product
                </Link>
                <DeleteProductButton
                  productId={product.id}
                  productTitle={product.title}
                  onDeleted={setDeletedProduct}
                />
              </div>
            </div>
          </div>
        </article>
      )}
    </main>
  );
}

export default ProductDetailsPage;
