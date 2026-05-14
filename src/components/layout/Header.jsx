import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaShoppingCart, FaUserShield, FaBars, FaTimes, FaChevronDown } from 'react-icons/fa';
import SearchSuggestions from './SearchSuggestions';
// ধরুন আপনার JSON ফাইলটি এই পথে আছে
import productData from '../../data/product.json'; 
import Logo from '../../assets/logo.png';
import "../../style/common_css/Header.css";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false); 
  const [activeSub, setActiveSub] = useState(null);
  const cartCount = 5;

  // সার্চ স্টেট
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef(null);

  const categories = Object.values(
    productData.reduce((acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = {
          id: item.category,
          title: item.categoryName, 
          subCategories: []
        };
      }
      
      // একটি সাবক্যাটেগরি একটি সাবক্যাটেগরি
      const subExists = acc[item.category].subCategories.find(s => s.slug === item.subcategory);
      if (!subExists) {
        acc[item.category].subCategories.push({
          name: item.subName, 
          slug: item.subcategory
        });
      }
      return acc;
    }, {})
  );

  const filteredProducts = productData.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 5); // প্রথম ৫টি রেজাল্ট দেখাবে

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    setShowSuggestions(value.length > 0);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleProductsClick = () => {
    if (window.innerWidth < 992) {
      setIsProductsOpen(!isProductsOpen);
    }
  };

  const handleSubToggle = (e, catId) => {
    e.stopPropagation();
    setActiveSub(activeSub === catId ? null : catId);
  };

  const closeAllMenus = () => {
    setIsMobileMenuOpen(false);
    setIsProductsOpen(false);
    setIsSearchOpen(false);
    setActiveSub(null);
    setShowSuggestions(false);
    setSearchQuery('');
  };

  return (
    <header className="header-wrapper shadow-sm">
      <div className="top-header">
        <div className="container d-flex align-items-center justify-content-between">
          <button className="mobile-toggle d-lg-none ms-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          <Link to="/" className="brand-logo" onClick={closeAllMenus}><img src={Logo} alt="Logo" /></Link>

          {/* ডেস্কটপ সার্চবার */}
          <div className="search-wrapper d-none d-md-block position-relative" ref={searchRef}>
            <div className="search-container">
              <input
                type="text"
                placeholder="পণ্য বা ব্লগ খুঁজুন..."
                className="search-input"
                value={searchQuery}
                onChange={handleSearchChange}
              />
              <button className="search-btn"><FaSearch /></button>
            </div>
            <SearchSuggestions
              results={filteredProducts}
              isVisible={showSuggestions}
              onClose={() => setShowSuggestions(false)}
              searchQuery={searchQuery}
            />
          </div>

          <div className="header-actions d-flex align-items-center">
            <button className="mobile-search-btn d-md-none me-3" onClick={() => setIsSearchOpen(!isSearchOpen)}>
              {isSearchOpen ? <FaTimes /> : <FaSearch />}
            </button>

            <Link to="/cart" className="cart-icon-wrapper me-2 me-md-3">
              <FaShoppingCart />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>

            <Link to="/admin/login" className="btn-admin-nav d-none d-lg-flex align-items-center">
              <FaUserShield className="me-1" /> লগইন
              {/* অ্যাডমিন */}
            </Link>

            {/* <button className="mobile-toggle d-lg-none ms-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button> */}
          </div>
        </div>

        {/* মোবাইলে স্লাইডিং সার্চবার */}
        <div className={`mobile-search-expandable d-md-none ${isSearchOpen ? 'active' : ''}`} ref={searchRef}>
          <div className="container py-2">
            <div className="search-container w-100">
              <input
                type="text"
                placeholder="পণ্য খুঁজুন..."
                className="search-input"
                value={searchQuery}
                onChange={handleSearchChange}
              />
              <button className="search-btn"><FaSearch /></button>
            </div>
            <SearchSuggestions
              results={filteredProducts}
              isVisible={showSuggestions}
              onClose={() => setShowSuggestions(false)}
              searchQuery={searchQuery}
            />
          </div>
        </div>
      </div>

      <nav className={`main-header ${isMobileMenuOpen ? 'show' : ''}`}>
        <div className="container">
          <ul className="nav-links">
            <li><Link to="/" onClick={closeAllMenus}>হোম</Link></li>

            <li className="dropdown-kb">
              <span className="dropdown-trigger" onClick={handleProductsClick}>
                পণ্যসমূহ <FaChevronDown className={`ms-1 transition-icon ${isProductsOpen ? 'rotate' : ''}`} />
              </span>

              <div className={`mega-menu ${isProductsOpen ? 'mobile-show' : ''}`}>
                <div className="container">
                  <div className="row">
                    {/* JSON থেকে জেনারেট হওয়া ডাইনামিক ক্যাটাগরি লুপ */}
                    {categories.map((cat) => (
                      <div className="col-lg-3 col-md-6 mb-2" key={cat.id}>
                        <h6 className="mega-title" onClick={(e) => handleSubToggle(e, cat.id)}>
                          {cat.title}
                          <FaChevronDown className={`float-end d-lg-none transition-icon ${activeSub === cat.id ? 'rotate' : ''}`} />
                        </h6>
                        <ul className={`mega-links ${activeSub === cat.id ? 'd-block' : 'd-none d-lg-block'}`}>
                          {cat.subCategories.map((sub, idx) => (
                            <li key={idx}>
                              {/* লিংকে ক্যাটাগরি ও সাব-ক্যাটাগরি স্লাগ পাঠানো হচ্ছে */}
                              <Link to={`/products?category=${cat.id}&sub=${sub.slug}`} onClick={closeAllMenus}>
                                {sub.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </li>

            <li><Link to="/blogs" onClick={closeAllMenus}>ব্লগ</Link></li>
            <li><Link to="/contact" onClick={closeAllMenus}>যোগাযোগ</Link></li>

            <li className="d-lg-none mt-2 pt-2 border-top">
              <Link to="/admin/login" className="admin-mobile-link" onClick={closeAllMenus}>
                <FaUserShield className="me-2" /> অ্যাডমিন প্যানেল
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;