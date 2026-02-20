import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function ItemCard({ item }) {
  const [fav, setFav] = useState(false);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const toggleFavorite = async (e) => {
    e.preventDefault(); // prevent link navigation
    try {
      await axios.put(
        `http://localhost:5000/api/items/favorite/${item._id}`,
        {},
        { headers: { Authorization: token } }
      );
      setFav(!fav);
    } catch (err) {
      console.log(err);
    }
  };

  const markSold = async (e) => {
    e.preventDefault(); // prevent link navigation
    try {
      await axios.put(
        `http://localhost:5000/api/items/sold/${item._id}`
      );
      window.location.reload();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="item-card">
      
      {/* Clickable Product Area */}
      <Link
        to={`/product/${item._id}`}
        style={{ textDecoration: "none", color: "black" }}
      >
        <img
          src={
            item.images && item.images.length > 0
              ? `http://localhost:5000/uploads/${item.images[0]}`
              : item.image
              ? `http://localhost:5000/uploads/${item.image}`
              : "https://via.placeholder.com/300"
          }
          alt={item.name}
          className="item-image"
        />

        <h3>{item.name}</h3>
        <p>₹ {item.price}</p>
        <p className="description">{item.description}</p>
      </Link>

      {/* Status */}
      <p
        className={
          item.status === "Sold"
            ? "status-sold"
            : "status-unsold"
        }
      >
        {item.status}
      </p>

      {/* Favorite Button */}
      <div className="favorite" onClick={toggleFavorite}>
        {fav ? "❤️" : "🤍"}
      </div>

      {/* Mark Sold */}
      {item.status === "Unsold" && (
        <button onClick={markSold}>
          Mark as Sold
        </button>
      )}

    </div>
  );
}

export default ItemCard;
