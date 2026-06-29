import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function Login() {

  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const response = await api.post(
        "/auth/login",
        formData
      );

      const data = response.data;

      if (data.token) {

        localStorage.setItem(
          "token",
          data.token
        );

        localStorage.setItem(
          "role",
          data.role
        );

        localStorage.setItem(
          "userId",
          data.userId
       );

        alert("Login Successful");

        if (data.role === "OWNER") {

          navigate("/owner");

        } else {

          navigate("/renter");

        }

      } else {

        alert(data.message);

      }

    } catch (error) {

      console.log(error);

      alert("Login Failed");

    }

  };

  return (

    <div className="login-page">

      <div className="login-box">

        <h1>SMART EQUIPMENT RENTAL PLATFORM</h1>

        <h2>Login</h2>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
            <div className = "password-box">
              <input
              type={showPassword ? "text": "password"}
              name="password"
              placeholder="Enter Password"
              value={formData.password}
              onChange={handleChange}
              required/>
              <span 
              className = "eye-icon"
              onClick={() =>
                setShowPassword(!showPassword)}>
                  {showPassword ? "🙈" : "👁️"}
                </span>
  
            </div>
          <button type="submit"> Login </button>
        </form>
        <br />
        <Link to="/"> New User ? Register Here </Link>
      </div>
    </div>
  );
}
export default Login;