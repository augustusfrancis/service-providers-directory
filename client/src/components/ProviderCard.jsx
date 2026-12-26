function ProviderCard({ provider }) {
  const copyPhone = () => {
    navigator.clipboard.writeText(provider.phone);
    // Optional: Show a temporary "Copied!" message
    alert('Phone number copied!');
  };

  return (
    <div className="provider-card">
      <h3>{provider.name}</h3>
      <p className="category">{provider.category}</p>
      <p className="location">📍 {provider.city}</p>
      <div className="phone-section">
        <span className="phone">📞 {provider.phone}</span>
        <button 
          className="copy-btn" 
          onClick={copyPhone}
          title="Copy phone number"
        >
          📋 Copy
        </button>
      </div>
      <div className="card-footer">
        <span className="rating">⭐ {provider.rating}</span>
        <span className="price">From ₹{provider.price_from}</span>
      </div>
    </div>
  );
}

export default ProviderCard;
