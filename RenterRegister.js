import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function RenterRegister() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
    role: "RENTER"
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await api.post(
        "/auth/register",
        formData
      );

      alert(
        "Renter Registered Successfully"
      );

      navigate("/login");

    } catch (error) {

      console.log(error);

      alert("Registration Failed");

    }
  };

  return (

    <div className="login-page">

      <div className="login-box">

        <h1>Renter Registration</h1>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Name"
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />

          <input
            type="text"
            name="mobile"
            placeholder="mobile"
            onChange={handleChange}
          />

          <div className="password-box">
             <input type={ showPassword ? "text" : "password" } 
             name="password" 
             placeholder="Enter Password" 
             value={formData.password}
             onChange={handleChange}
             required 
             /> 
             <span 
             className="eye-icon" 
             onClick={() => setShowPassword( !showPassword ) } > 
             {showPassword ? "🙈" : "👁️"} 
             </span> 
             </div>

          <button type="submit">
            Register
          </button>

        </form>

      </div>

    </div>
  );
}

export default RenterRegister;