const BASE_URL = "https://fakestoreapi.com";

async function fetchJSON(path, options = {}) {
  let response;

  try {
    response = await fetch(BASE_URL + path, options);
  } catch {
    throw new Error("Network error: couldn't reach the server. Check your internet connection.");
  }

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  // The API returns status 200 with an empty body for an unknown product id
  const text = await response.text();
  if (text === "") {
    throw new Error("Not found");
  }

  return JSON.parse(text);
}

function sendJSON(path, method, data) {
  return fetchJSON(path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function getAllProducts() {
  return fetchJSON("/products");
}

export function getCategories() {
  return fetchJSON("/products/categories");
}

export function getProductsByCategory(category) {
  return fetchJSON(`/products/category/${encodeURIComponent(category)}`);
}

export function getProductById(id) {
  return fetchJSON(`/products/${id}`);
}

export function createProduct(product) {
  return sendJSON("/products", "POST", product);
}

export function updateProduct(id, product) {
  return sendJSON(`/products/${id}`, "PUT", product);
}

export function patchProduct(id, changes) {
  return sendJSON(`/products/${id}`, "PATCH", changes);
}

export function deleteProduct(id) {
  return fetchJSON(`/products/${id}`, { method: "DELETE" });
}
