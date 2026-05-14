
import { Link } from 'react-router-dom';

const SearchSuggestions = ({ results, isVisible, onClose, searchQuery }) => {
  // যদি সার্চবার খালি থাকে অথবা দৃশ্যমান না হয়, তবে কিছু দেখানোর দরকার নেই
  if (!isVisible || !searchQuery) return null;

  return (
    <div className="search-suggestions-overlay shadow-lg">
      <div className="suggestions-header d-flex justify-content-between p-2">
        <span>খুঁজে পাওয়া পণ্যসমূহ ({results.length})</span>
        <button className="btn-close-sm" onClick={onClose}>&times;</button>
      </div>

      <div className="suggestions-list">
        {results.length > 0 ? (
          results.map((product) => (
            <Link 
              to={`/product/${product.id}`} 
              key={product.id} 
              className="suggestion-card"
              onClick={onClose}
            >
              <div className="suggestion-img">
                <img src={product.image[0]} alt={product.name} />
              </div>
              <div className="suggestion-info">
                <h6>{product.name}</h6>
                <p className="price">৳{product.price}</p>
              </div>
            </Link>
          ))
        ) : (
          <div className="p-3 text-center text-muted">
            <p>দুঃখিত, কোনো পণ্য পাওয়া যায়নি!</p>
          </div>
        )}
      </div>

      {results.length > 0 && (
        <Link to={`/search?q=${searchQuery}`} className="view-all-link" onClick={onClose}>
          সবগুলো দেখুন
        </Link>
      )}
    </div>
  );
};

export default SearchSuggestions;