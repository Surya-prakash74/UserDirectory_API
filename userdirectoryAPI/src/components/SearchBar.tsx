interface SearchBarProps {
  searchTerm: string;
  selectedCity: string;
  cities: string[];
  onSearchChange: (value: string) => void;
  onCityChange: (value: string) => void;
}

function SearchBar({
  searchTerm,
  selectedCity,
  cities,
  onSearchChange,
  onCityChange,
}: SearchBarProps) {
  return (
    <div className="search-container">
      <div className="search-box">
        <span>🔍</span>

        <input
          type="text"
          placeholder="Search users by name..."
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <select
        value={selectedCity}
        onChange={(event) => onCityChange(event.target.value)}
      >
        <option value="">All Cities</option>

        {cities.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SearchBar;