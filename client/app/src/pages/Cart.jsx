import { useEffect, useState } from "react";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  // Load cart from localStorage
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(data);
  }, []);

  // Get first image safely
  const getImage = (item) => {
    if (item.images && item.images.length > 0) {
      return item.images[0];
    }
    if (item.image) {
      return item.image;
    }
    return null;
  };

  // Remove single item
  const removeItem = (indexToRemove) => {
    const updatedCart = cartItems.filter(
      (_, index) => index !== indexToRemove
    );
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // Clear entire cart
  const clearCart = () => {
    localStorage.removeItem("cart");
    setCartItems([]);
  };

  // Calculate total
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + Number(item.price || 0),
    0
  );

  return (
    <div style={{ padding: "40px" }}>
      <h2>My Cart</h2>

      {cartItems.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          {cartItems.map((item, index) => (
            <div
              key={index}
              style={{
                marginBottom: "20px",
                padding: "15px",
                border: "1px solid #ddd",
                borderRadius: "8px",
              }}
            >
              <img
                src={
                  getImage(item)
                    ? `http://localhost:5000/uploads/${getImage(item)}`
                    : "https://via.placeholder.com/150"
                }
                alt={item.name}
                style={{ width: "150px", display: "block", marginBottom: "10px" }}
              />

              <h3>{item.name}</h3>
              <p>₹ {item.price}</p>

              <button
                onClick={() => removeItem(index)}
                style={{
                  background: "red",
                  color: "white",
                  padding: "5px 10px",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Remove
              </button>
            </div>
          ))}

          <h3>Total: ₹ {totalPrice}</h3>

          <button
            onClick={clearCart}
            style={{
              marginTop: "10px",
              padding: "8px 15px",
              background: "black",
              color: "white",
              border: "none",
              cursor: "pointer",
            }}
          >
            Clear Cart
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
