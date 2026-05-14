
import { Link } from "react-router-dom";
import BlogData from "../../../../data/blog.json"; 
import "../../../../style/common_css/BlogCard.css";
import BlogCard from "../../../shared/BlogCard";
import { FaArrowRight } from "react-icons/fa6";

const RecentBlogs = () => {
  const blogs = BlogData.slice(0, 3);
  return (
    <section className="recent-blogs-section py-5">
      <div className="container">
        {/* Section Header */}
        <div className="section-header d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
          <div>
            <h2 className="section-title">কৃষি পরামর্শ ও ব্লগ</h2>
            <div className="title-underline"></div>
          </div>
          <Link to="/blogs" className="btn-accent-kb text-decoration-none d-flex align-items-center gap-2">
            <FaArrowRight /> সবগুলো ব্লগ দেখুন
          </Link>
        </div>

        <div className="row g-2 g-md-3 g-lg-4">
          {blogs.map((blog) => (
            <div className="col-md-4" key={blog.id}>
              <BlogCard blog={blog} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentBlogs;