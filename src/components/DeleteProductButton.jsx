import { useState } from "react";
import { deleteProduct } from "../api/products";

function DeleteProductButton({ productId, productTitle, onDeleted }) {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState(null);

  async function handleClick() {
    const confirmed = window.confirm(`Delete "${productTitle}"? This can't be undone.`);
    if (!confirmed) {
      return;
    }

    setDeleting(true);
    setError(null);

    try {
      const data = await deleteProduct(productId);
      onDeleted(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <>
      <button type="button" className="btn btn-danger" onClick={handleClick} disabled={deleting}>
        {deleting ? "Deleting..." : "Delete product"}
      </button>

      {error && <p className="form-error">Couldn't delete: {error}</p>}
    </>
  );
}

export default DeleteProductButton;
