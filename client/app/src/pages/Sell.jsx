import { useState } from "react";
import axios from "axios";
function Sell() {
  const token = localStorage.getItem("token");
 

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    image: null
  });
  

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleFile = e => {
  setForm({ ...form, image: e.target.files });
  };


  const upload = async () => {
  const data = new FormData();
  data.append("name", form.name);
  data.append("price", form.price);
  data.append("description", form.description);

  for (let i = 0; i < form.image.length; i++) {
    data.append("images", form.image[i]);
  }

  await axios.post(
    "http://localhost:5000/api/items",
    data,
    { headers: { Authorization: token } }
  );

  setSuccess(true);
};


  return (
    <div className="center-page">
      <div className="card">
        <h2>Sell Item</h2>
        <input name="name" placeholder="Item Name" onChange={handleChange} />
        <input name="price" placeholder="Price" onChange={handleChange} />
        <input name="description" placeholder="One line description" onChange={handleChange} />
        <input type="file" multiple onChange={handleFile} />

        <button onClick={upload}>Upload</button>
      </div>
    </div>
  );
}

export default Sell;
