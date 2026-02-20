import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="navbar">
      <Link to="/" style={{color:"#38bdf8"}}>HyperLocal</Link>

      <div className="nav-links">
        {token ? (
          <>
            <Link to="/dashboard">Items</Link>
            <Link to="/sell">Sell</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/cart">Cart</Link>
            <Link to="/wishlist">Wishlist</Link>

            <span onClick={logout} style={{marginLeft:"20px", cursor:"pointer"}}>Logout</span>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </div>
  );
}

export default Navbar;
