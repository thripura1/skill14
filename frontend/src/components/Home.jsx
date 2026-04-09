import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    const username = localStorage.getItem("username");
    if (!username) {
      navigate("/");
    }
  }, [navigate]);

  return (
    <div>
      <Navbar />
      <div className="container">
        <h2>Home Page</h2>
        <p>Welcome! You are logged in.</p>
      </div>
    </div>
  );
}

export default Home;