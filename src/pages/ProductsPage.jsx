import { useState, useEffect } from "react";
import { getAllProducts, getCategories, getProductsByCategory } from "../api/products";
import ProductCard from "../components/ProductCard";
import CategoryFilter from "../components/CategoryFilter";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let ignore = false;

    getCategories()
      .then((data) => {
        if (!ignore) setCategories(data);
      })
      .catch(() => {});

    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    // Ignore responses from an older request if the category changes quickly
    let ignore = false;

    async function loadProducts() {
      try {
        const data =
          selectedCategory === "all"
            ? await getAllProducts()
            : await getProductsByCategory(selectedCategory);

        if (!ignore) setProducts(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadProducts();

    return () => {
      ignore = true;
    };
  }, [selectedCategory, retryCount]);

  function handleCategoryChange(category) {
    if (category === selectedCategory) return;
    setLoading(true);
    setError(null);
    setSelectedCategory(category);
  }

  function handleRetry() {
    setLoading(true);
    setError(null);
    setRetryCount((count) => count + 1);
  }

  return (
    <main className="container">
      <h1>Products</h1>

      <CategoryFilter
        categories={categories}
        selected={selectedCategory}
        onSelect={handleCategoryChange}
      />

      {loading && <Loader />}

      {error && <ErrorMessage message={error} onRetry={handleRetry} />}

      {!loading && !error && (
        <>
          <p className="result-count">{products.length} products</p>

          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </main>
  );
}

export default ProductsPage;
