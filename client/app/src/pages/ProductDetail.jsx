import { useParams ,Link} from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [currentImg, setCurrentImg] = useState(0);
  const user = JSON.parse(localStorage.getItem("user"));
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/items/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  const addToCart = () => {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  // 🔥 Check if item already exists by _id
  const alreadyInCart = cart.find(item => item._id === product._id);

  if (alreadyInCart) {
    alert("Item already in cart");
    return;
  }

  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to Cart");
};

  const addToWishlist = () => {
    const wish = JSON.parse(localStorage.getItem("wishlist")) || [];
    wish.push(product);
    localStorage.setItem("wishlist", JSON.stringify(wish));
    alert("Added to Wishlist");
  };

  if (!product) return <div style={{ padding: "50px" }}>Loading...</div>;

  // 🟢 Normalize images (important fix)
  const imageArray =
    product.images?.length > 0
      ? product.images
      : product.image
      ? [product.image]
      : [];
  return (
    <div className="product-page">
      
      {/* LEFT SIDE - IMAGES */}
      <div className="product-images">
        
        {/* MAIN IMAGE */}
        {imageArray.length > 0 && (
          <img
            src={`http://localhost:5000/uploads/${imageArray[currentImg]}`}
            alt=""
            className="main-img"
          />
        )}

        {/* THUMBNAILS */}
        {imageArray.length > 1 && (
          <div className="thumbnail-row">
            {imageArray.map((img, index) => (
              <img
                key={index}
                src={`http://localhost:5000/uploads/${img}`}
                alt=""
                onClick={() => setCurrentImg(index)}
                style={{
                  border:
                    currentImg === index
                      ? "2px solid #38bdf8"
                      : "2px solid transparent",
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* RIGHT SIDE - INFO */}
      <div className="product-info">
        <h2>{product.name}</h2>
        <p className="price">₹ {product.price}</p>
        <p>{product.description}</p>

        <h4>Seller Details</h4>
        <p>Name: {product.sellerName}</p>
        <p>Email: {product.sellerEmail}</p>
        <p>Phone: {product.sellerPhone}</p>

        <button onClick={addToCart}>Add to Cart</button>
        <button onClick={addToWishlist}>Wishlist</button>
        {user && user._id !== product.user && (
  <Link to={`/chat/${product.user}`}>
    <button type="button">Chat with Seller</button>
  </Link>
)}
      </div>
    </div>
  );
}

export default ProductDetail;
