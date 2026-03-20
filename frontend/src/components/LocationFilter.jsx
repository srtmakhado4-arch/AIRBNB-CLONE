import { useState } from "react";

function LocationFilter({ listings, setFiltered }) {
  const [location, setLocation] = useState("");

  const handleFilter = () => {
    const results = listings.filter((l) =>
      l.location.toLowerCase().includes(location.toLowerCase())
    );

    setFiltered(results);
  };

  return (
    <div className="filter">
      <input
        type="text"
        placeholder="Search location..."
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />

      <button onClick={handleFilter}>Search</button>
    </div>
  );
}

export default LocationFilter;