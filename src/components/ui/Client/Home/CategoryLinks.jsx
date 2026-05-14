import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaSeedling, 
  FaFlask, 
  FaBug, 
  FaTractor, 
  FaWater, 
  FaLeaf 
} from 'react-icons/fa';
// import '../../style/pages_css/CategoryLinks.css';

const CategoryLinks = () => {
  const categories = [
    { id: 1, name: "বীজ", icon: <FaSeedling />, slug: "seeds" },
    { id: 2, name: "সার", icon: <FaFlask />, slug: "fertilizer" },
    { id: 3, name: "কীটনাশক", icon: <FaBug />, slug: "pesticides" },
    { id: 4, name: "আধুনিক যন্ত্রপাতি", icon: <FaTractor />, slug: "tools" },
    { id: 5, name: "সেচ ব্যবস্থা", icon: <FaWater />, slug: "irrigation" },
    { id: 6, name: "ছাদ বাগান", icon: <FaLeaf />, slug: "rooftop-gardening" },
  ];

  return (
    <section className="category-links-section py-4 mt-3 bg-white border-bottom container">
      <div className="container">
        {/* Bootstrap Flex Classes for Horizontal Scroll */}
        <div className="category-scroll-wrapper d-flex flex-nowrap justify-content-start justify-content-lg-center">
          {categories.map((cat) => (
            <Link 
              to={`/products?category=${cat.slug}`} 
              key={cat.id} 
              className="category-item text-decoration-none"
            >
              <div className="icon-circle shadow-sm">
                {cat.icon}
              </div>
              <p className="category-text mb-0">{cat.name}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryLinks;