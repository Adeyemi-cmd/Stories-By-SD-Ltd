import { Link } from "react-router-dom";
import "./Blog.css";

import minCom from "../../assets/images/miniCom.jpeg";
import Arrrow from "../../assets/images/arrowblog.svg";

export default function Blog() {
  const posts = [
    {
      id: 1,
      image: minCom,
      description:
        "Introducing Stories by SD: Your Marketing Partner for Growth Without the Overhead",
      pText:
        "In today's fast-moving digital world, early-stage tech founders and growing businesses face a common dilemma: they need brilliant marketing to scale, but don’t have the bandwidth, or the budget for a full in-house team. That's where Stories by SD comes in.",
      readMoreBtn: "Read More",
      icon: Arrrow,
      path: "/blog/post-1",
    },
    {
      id: 2,
      image: minCom,
      description:
        "Introducing Stories by SD: Your Marketing Partner for Growth Without the Overhead",
      pText:
        "In today's fast-moving digital world, early-stage tech founders and growing businesses face a common dilemma: they need brilliant marketing to scale, but don’t have the bandwidth, or the budget for a full in-house team. That's where Stories by SD comes in.",
      readMoreBtn: "Read More",
      icon: Arrrow,
      path: "/blog/post-1",
    },
    {
      id: 3,
      image: minCom,
      description:
        "Introducing Stories by SD: Your Marketing Partner for Growth Without the Overhead",
      pText:
        "In today's fast-moving digital world, early-stage tech founders and growing businesses face a common dilemma: they need brilliant marketing to scale, but don’t have the bandwidth, or the budget for a full in-house team. That's where Stories by SD comes in.",
      readMoreBtn: "Read More",
      icon: Arrrow,
      path: "/blog/post-1",
    },
    {
      id: 4,
      image: minCom,
      description:
        "Introducing Stories by SD: Your Marketing Partner for Growth Without the Overhead",
      pText:
        "In today's fast-moving digital world, early-stage tech founders and growing businesses face a common dilemma: they need brilliant marketing to scale, but don’t have the bandwidth, or the budget for a full in-house team. That's where Stories by SD comes in.",
      readMoreBtn: "Read More",
      icon: Arrrow,
      path: "/blog/post-1",
    },
  ];

  return (
    <>
      <section>
        <div className="blog_container">
          <div className="blog_flexBox">
            {posts.map((eachCon) => (
              <div className="blog_content" key={eachCon.id}>
                <div className="blog_image">
                  <img src={eachCon.image} alt="computer preview" loading="lazy" decoding="async" />
                </div>
                <div className="blog_text">
                  <h1>{eachCon.description}</h1>
                  <p>{eachCon.pText}</p>
                  <Link to={eachCon.path} className="blog_link">
                    <button className="blog_btn">
                      {eachCon.readMoreBtn}{" "}
                      <img src={eachCon.icon} alt="arrow_icon" />
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
