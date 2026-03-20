import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [listings, setListings] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios.get("http://localhost:5000/api/listings")
      .then(res => setListings(res.data));
  }, []);

  const deleteListing = (id) => {
    axios.delete(`http://localhost:5000/api/listings/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(() => setListings(listings.filter(l => l._id !== id)));
  };

  return (
    <div>
      <h1>Admin Dashboard</h1>
      {listings.map(l => (
        <div key={l._id}>
          <h3>{l.title}</h3>
          <p>{l.location}</p>
          <p>${l.price}</p>
          <button onClick={() => deleteListing(l._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}