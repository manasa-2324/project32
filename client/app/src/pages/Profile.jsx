import { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/items")
      .then(res => {
        const userItems = res.data.filter(i => i.seller === user._id);
        setItems(userItems);
      });
  }, []);

  const unsoldCount = items.filter(i => i.status === "Unsold").length;

  return (
    <div className="center-page">
      <div>
        <h2>Profile</h2>
        <p>Name: {user.name}</p>
        <p>Email: {user.email}</p>
        <p>Phone: {user.phone}</p>
        <p>Unsold Items: {unsoldCount}</p>
      </div>
    </div>
  );
}

export default Profile;
