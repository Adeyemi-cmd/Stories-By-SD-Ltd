import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// general css
import "./index.css";
import AppLayout from "./AppLayout";

//pages
import Services from "./pages/Services/Services";
import Work from "./pages/Work/Work";
import About from "./pages/About/About";
import Blog from "./pages/Blog/Blog";
import Impact from "./pages/Impact/Impact";
import BlogPost from "./pages/Blog/BlogPost";
import Contact from "./pages/Contact/Contact";
import NotFound from "./pages/NotFound/NotFound";

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Services />,
      },
      {
        path: "/work",
        element: <Work />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/impact",
        element: <Impact />,
      },
      {
        path: "/blog",
        element: <Blog />,
      },
      {
        path: "/blog/post-1",
        element: <BlogPost />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />
);
