import { Outlet, useLocation } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

const FOOTER_ROUTES = new Set(["/", "/work", "/about", "/impact", "/blog"]);

/** Root application layout wrapping the navbar, active route content, and shared footer. */
export default function AppLayout() {
  const { pathname } = useLocation();
  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;

  const footerVariant =
    normalizedPath === "/blog/post-1"
      ? "blog"
      : FOOTER_ROUTES.has(normalizedPath)
        ? "default"
        : null;

  return (
    <div className="app_layout">
      <ScrollToTop />
      <Navbar />
      <main className="main_content">
        <Outlet />
      </main>
      {footerVariant && <Footer variant={footerVariant} />}
    </div>
  );
}
