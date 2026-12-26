function CityFilter({ value, onChange, cities }) {
  return (
    <div className="city-filter">
      <label htmlFor="city">City:</label>
      <select
        id="city"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">All Cities</option>
        {cities.map(city => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CityFilter;
