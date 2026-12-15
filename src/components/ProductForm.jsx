import { useState, useEffect } from "react";
import { getCategories } from "../api/products";

const EMPTY_PRODUCT = {
  title: "",
  price: "",
  category: "",
  description: "",
  image: "",
};

// Returns an error message, or null when everything is fine
function validate(values) {
  if (values.title.trim() === "") {
    return "Please enter a title.";
  }

  const price = Number(values.price);
  if (Number.isNaN(price) || price <= 0) {
    return "Price must be a number greater than 0.";
  }

  if (values.category === "") {
    return "Please choose a category.";
  }

  if (values.description.trim() === "") {
    return "Please enter a description.";
  }

  if (!values.image.trim().startsWith("http")) {
    return "Image URL must start with http.";
  }

  return null;
}

function ProductForm({ initialValues = EMPTY_PRODUCT, submitLabel, submitting, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [formError, setFormError] = useState(null);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    let ignore = false;

    async function loadCategories() {
      try {
        const data = await getCategories();
        if (!ignore) setCategories(data);
      } catch {
        if (!ignore) setFormError("Couldn't load categories. Refresh the page to try again.");
      }
    }

    loadCategories();

    return () => {
      ignore = true;
    };
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const message = validate(values);
    if (message) {
      setFormError(message);
      return;
    }

    setFormError(null);
    onSubmit({
      title: values.title.trim(),
      price: Number(values.price),
      category: values.category,
      description: values.description.trim(),
      image: values.image.trim(),
    });
  }

  return (
    <form className="product-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="title">Title</label>
        <input id="title" name="title" type="text" value={values.title} onChange={handleChange} />
      </div>

      <div className="form-field">
        <label htmlFor="price">Price ($)</label>
        <input
          id="price"
          name="price"
          type="number"
          step="0.01"
          min="0"
          value={values.price}
          onChange={handleChange}
        />
      </div>

      <div className="form-field">
        <label htmlFor="category">Category</label>
        <select id="category" name="category" value={values.category} onChange={handleChange}>
          <option value="">Choose a category</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          rows={4}
          value={values.description}
          onChange={handleChange}
        />
      </div>

      <div className="form-field">
        <label htmlFor="image">Image URL</label>
        <input
          id="image"
          name="image"
          type="url"
          placeholder="https://..."
          value={values.image}
          onChange={handleChange}
        />
      </div>

      {formError && <p className="form-error">{formError}</p>}

      <button type="submit" className="btn" disabled={submitting}>
        {submitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}

export default ProductForm;
