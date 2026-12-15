import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { getProductById, updateProduct } from "../api/products";
import ProductForm from "../components/ProductForm";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function EditProductPage() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  const [submitting, setSubmitting] = useState(false);
  const [saveError, setSaveError] = useState(null);
  const [savedProduct, setSavedProduct] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function loadProduct() {
      try {
        const data = await getProductById(id);
        if (!ignore) setProduct(data);
      } catch (err) {
        if (!ignore) setLoadError(err.message);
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
    setLoadError(null);
    setRetryCount((count) => count + 1);
  }

  async function handleUpdate(changes) {
    setSubmitting(true);
    setSaveError(null);

    try {
      const data = await updateProduct(id, changes);
      setSavedProduct(data);
    } catch (err) {
      setSaveError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (savedProduct) {
    return (
      <main className="container">
        <div className="success-box">
          <h1>Changes saved</h1>
          <p>
            Product <strong>{savedProduct.id}</strong> is now "{savedProduct.title}".
          </p>
          <p>
            Category: {savedProduct.category}. Price: ${savedProduct.price.toFixed(2)}.
          </p>
          <p>Fake Store API doesn't really save changes, so the product page still shows the old version.</p>

          <div className="form-actions">
            <Link to={`/products/${id}`} className="btn">
              View product
            </Link>
            <Link to="/" className="back-link">
              ← Back to products
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="container">
      <Link to={`/products/${id}`} className="back-link">
        ← Back to product
      </Link>

      <h1>Edit product</h1>

      {loading && <Loader text="Loading product..." />}

      {loadError === "Not found" && (
        <ErrorMessage message={`We couldn't find a product with id "${id}".`} />
      )}

      {loadError && loadError !== "Not found" && (
        <ErrorMessage message={loadError} onRetry={handleRetry} />
      )}

      {saveError && <ErrorMessage message={saveError} />}

      {!loading && !loadError && product && (
        <ProductForm
          initialValues={product}
          submitLabel="Save changes"
          submitting={submitting}
          onSubmit={handleUpdate}
        />
      )}
    </main>
  );
}

export default EditProductPage;
