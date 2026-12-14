import { Link, useLocation } from "react-router";

function NotFoundPage() {
  const location = useLocation();

  return (
    <main className="container">
      <div className="not-found">
        <p className="not-found-code">404</p>
        <h1>Page not found</h1>
        <p>
          There's no page at <code>{location.pathname}</code>.
        </p>
        <Link to="/" className="btn">
          Back to products
        </Link>
      </div>
    </main>
  );
}

export default NotFoundPage;
