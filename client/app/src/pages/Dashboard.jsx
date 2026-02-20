import { useEffect, useState } from "react";
import axios from "axios";
import ItemCard from "../components/ItemCard.jsx";

function Dashboard() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get("http://localhost:5000/api/items/others", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then(res => {
      setItems(res.data);
    })
    .catch(err => {
      console.log(err);
    });

  }, []);

  return (
    <div className="dashboard">
      <div className="items-grid">
        {items.length > 0 ? (
          items.map(item => (
            <ItemCard key={item._id} item={item} />
          ))
        ) : (
          <p>No items found</p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;