import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  });

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const register = async () => {
    await axios.post("http://localhost:5000/api/auth/register", form);
    alert("Registered Successfully");
    navigate("/login");
  };

  return (
    <div className="center-page">
      <div className="card">
        <h2>Register</h2>
        <input name="name" placeholder="Full Name" onChange={handleChange} />
        <input name="email" placeholder="rollno@gnits.ac.in" onChange={handleChange} />
        <input name="phone" placeholder="10 digit phone number" onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} />
        <button onClick={register}>Register</button>
      </div>
    </div>
  );
}

export default Register;
