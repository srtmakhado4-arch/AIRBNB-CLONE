import { useEffect, useState } from "react";
import axios from "axios";

export default function Reservations() {
  const [reservations, setReservations] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios.get("http://localhost:5000/api/reservations", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setReservations(res.data));
  }, []);

  return (
    <div>
      <h1>Reservations</h1>
      {reservations.map(r => (
        <div key={r._id}>
          <p>{r.userName} booked {r.listingId.title} on {new Date(r.date).toLocaleDateString()}</p>
        </div>
      ))}
    </div>
  );
}