import { Link } from "react-router-dom";

function Signup() {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Create Account</h1>
        <p>Join us today!</p>

        <form>
          <input
            type="text"
            placeholder="Enter Full Name"
            required
          />

          <input
            type="email"
            placeholder="Enter Email"
            required
          />

          <input
            type="password"
            placeholder="Create Password"
            required
          />

          <button type="submit">Sign Up</button>
        </form>

        <p>
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;