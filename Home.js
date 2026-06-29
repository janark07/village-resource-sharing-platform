import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  return (
    <div className="home-page">

      <div className="home-box">
        

        <h1>SMART AGRICULTURAL EQUIPMENT RENTAL AND SHARING PLATFORM</h1>

        <p>
           A Digital Solution for Equipment Sharing, Booking and Management
        </p>

        <button
          onClick={() =>
            navigate("/owner-register")
          }
        >
          👨‍🌾 Register as Owner
        </button>

        <button
          onClick={() =>
            navigate("/renter-register")
          }
        >
          🚜 Register as Renter
        </button>

        <button
          onClick={() =>
            navigate("/login")
          }
        >
         🔐 Login
        </button>

      </div>

    </div>
  );
}

export default Home;