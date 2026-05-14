import React from 'react';
import { FaArrowRight, FaCalendarAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const BlogCard = ({ blog }) => {
    const createPreviewText = (html, maxLength = 100) => {
    const doc = new DOMParser().parseFromString(html, "text/html");
    const text = doc.body.textContent || "";
    return text.length > maxLength ? text.substring(0, maxLength) + "..." : text;
  };
    return (
        <div>
            <div className="blog-card h-100">
                {/* Image Section */}
                <div className="blog-image-wrapper">
                  <img
                    src={blog.image && blog.image.length > 0 ? blog.image[0] : "https://via.placeholder.com/600x400?text=No+Image"}
                    alt={blog.title}
                    className="blog-top-img"
                  />
                  <div className="blog-date-tag">
                    <FaCalendarAlt className="me-1" /> {blog.date}
                  </div>
                </div>

                {/* Content Section */}
                <div className="blog-body p-4">
                  <h5 className="blog-title">
                    <Link to={`/blog/${blog.slug}`} className="blog-title-link">
                      {blog.title}
                    </Link>
                  </h5>
                  
                  {/* react-quill-new থেকে আসা কন্টেন্টের টেক্সট প্রিভিউ */}
                  <p className="blog-excerpt text-muted">
                    {createPreviewText(blog.description)}
                  </p>

                  <Link to={`/blog/${blog.slug}`} className="blog-read-more">
                    আরও পড়ুন <FaArrowRight className="ms-2" />
                  </Link>
                </div>
              </div>
        </div>
    );
};

export default BlogCard;