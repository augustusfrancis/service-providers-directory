function ProviderCard({ provider }) {
  return (
    <div className="provider-card">
      <h3>{provider.name}</h3>
      <p className="category">{provider.category}</p>
      <p className="location">📍 {provider.city}</p>
      <div className="card-footer">
        <span className="rating">⭐ {provider.rating}</span>
        <span className="price">From ₹{provider.price_from}</span>
      </div>
    </div>
  );
}

export default ProviderCard;
