import { useState } from "react";
import { Link } from "react-router";
import { createProduct } from "../api/products";
import ProductForm from "../components/ProductForm";
import ErrorMessage from "../components/ErrorMessage";

function CreateProductPage() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [createdProduct, setCreatedProduct] = useState(null);

  async function handleCreate(product) {
    setSubmitting(true);
    setError(null);

    try {
      const data = await createProduct(product);
      setCreatedProduct(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (createdProduct) {
    return (
      <main className="container">
        <div className="success-box">
          <h1>Product created</h1>
          <p>
            The API returned id <strong>{createdProduct.id}</strong> for "{createdProduct.title}"
            (${createdProduct.price.toFixed(2)}).
          </p>
          <p>Fake Store API doesn't really save new products, so it won't appear in the list.</p>

          <div className="form-actions">
            <button className="btn" onClick={() => setCreatedProduct(null)}>
              Add another product
            </button>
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
      <Link to="/" className="back-link">
        ← Back to products
      </Link>

      <h1>Add a product</h1>

      {error && <ErrorMessage message={error} />}

      <ProductForm submitLabel="Create product" submitting={submitting} onSubmit={handleCreate} />
    </main>
  );
}

export default CreateProductPage;
