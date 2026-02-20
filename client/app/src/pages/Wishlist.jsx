import { useEffect, useState } from "react";

function Wishlist() {
  const [wishItems, setWishItems] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishItems(data);
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h2>My Wishlist</h2>

      {wishItems.length === 0 ? (
        <p>No liked items</p>
      ) : (
        wishItems.map((item, index) => (
          <div key={index} style={{ marginBottom: "20px" }}>
            <h3>{item.name}</h3>
            <p>₹ {item.price}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Wishlist;
