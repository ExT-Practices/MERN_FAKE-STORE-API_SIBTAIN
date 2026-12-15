import { useState } from "react";
import { patchProduct } from "../api/products";

function PriceUpdateForm({ productId, currentPrice, onPriceUpdated }) {
  const [price, setPrice] = useState(currentPrice);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  function handleChange(event) {
    setPrice(event.target.value);
    setSuccess(false);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const newPrice = Number(price);
    if (Number.isNaN(newPrice) || newPrice <= 0) {
      setError("Price must be a number greater than 0.");
      return;
    }

    setSaving(true);
    setError(null);
    setSuccess(false);

    try {
      const data = await patchProduct(productId, { price: newPrice });
      onPriceUpdated(data);
      setSuccess(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="price-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="new-price">Update price ($)</label>

      <div className="price-form-row">
        <input
          id="new-price"
          type="number"
          step="0.01"
          min="0"
          value={price}
          onChange={handleChange}
        />
        <button type="submit" className="btn" disabled={saving}>
          {saving ? "Saving..." : "Update"}
        </button>
      </div>

      {error && <p className="form-error">{error}</p>}
      {success && <p className="form-success">Price updated.</p>}
    </form>
  );
}

export default PriceUpdateForm;
