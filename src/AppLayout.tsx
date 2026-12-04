import { Outlet } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";
import Navbar from "./components/Navbar/Navbar";

/** Root application layout wrapping the navbar and active route content. */
export default function AppLayout() {
  return (
    <div className="app_layout">
      <ScrollToTop />
      <Navbar />
      <main className="main_content">
        <Outlet />
      </main>
    </div>
  );
}
