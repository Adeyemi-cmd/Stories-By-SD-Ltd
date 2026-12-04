import { Link } from "react-router-dom";
import "./Footer.css";

type FooterProps = {
  variant?: "default" | "blog";
};

/** Shared call-to-action footer rendered across content pages. */
export default function Footer({ variant = "default" }: FooterProps) {
  if (variant === "blog") {
    return (
      <footer>
        <div className="odd_container footer_bg_color footer_blog">
          <div className="footer_width footer_blog_con">
            <h1>Let's Build Your Story</h1>
            <p>
              At Stories by SD, we believe that great marketing starts with a
              great story—and we're here to help you tell yours.
            </p>
            <p>
              Ready to scale smart, not scrappy?{" "}
              <strong className="strong">
                Let's write your next chapter—together.
              </strong>
            </p>
            <Link to="/contact">
              <button className="button footer_button">
                <span>Get in touch</span>
              </button>
            </Link>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer>
      <div className="odd_container footer_bg_color">
        <div className="footer_width">
          <h1>Let's craft a powerful story for your brand together.</h1>
          <p>
            Ready to see the impact of a strong marketing strategy? Request a
            consultation today!
          </p>
          <Link to="/contact">
            <button className="button footer_button">
              <span>Get in touch</span>
            </button>
          </Link>
        </div>
      </div>
    </footer>
  );
}
