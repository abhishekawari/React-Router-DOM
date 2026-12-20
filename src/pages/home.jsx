import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-container">
      <h1>Welcome to React Router App</h1>

      <p>
        Explore our website and experience
        smooth navigation between pages.
      </p>

      <div className="home-buttons">
        <Link to="/login" className="btn">
          Login
        </Link>

        <Link to="/signup" className="btn">
          Sign Up
        </Link>

        <Link to="/dashboard" className="btn">
          Dashboard
        </Link>
      </div>
    </div>
  );
}

export default Home;