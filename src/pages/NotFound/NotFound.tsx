import { Link } from "react-router-dom";
import "./NotFound.css";

/** Fallback 404 page for unmatched routes. */
export default function NotFound() {
  return (
    <section className="not_found_container">
      <p className="not_found_code">404</p>
      <h1>Page not found</h1>
      <p className="not_found_desc">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="not_found_link">
        Back to home
      </Link>
    </section>
  );
}
