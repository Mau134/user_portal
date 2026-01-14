import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

export default function LecturerLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    const res = await fetch(
      "http://localhost/user_portal/backend/auth/login.php",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role: "admin" })
      }
    );

    const data = await res.json();

    if (!data.success) {
      setError(data.message);
      return;
    }

    localStorage.setItem("user_id", data.user_id);
    localStorage.setItem("role", "admin");
    navigate("/admin");
  }

  return (
    <div className="auth-container">
      <h2>Lecturer Login</h2>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Lecturer Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}
