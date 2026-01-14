import { useState } from "react";
import { useNavigate } from "react-router-dom";
import IOSInput from "../components/IOSInput";
import IOSButton from "../components/IOSButton";
import "../styles/auth.css";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  async function handleRegister() {
    if (!email || !password) {
      setMessage("Please fill in all fields");
      return;
    }

    const res = await fetch(
      "http://localhost/user_portal/backend/auth/register.php",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      }
    );

    const data = await res.json();

    if (data.success) {
      navigate("/"); // go to login
    } else {
      setMessage(data.error);
    }
  }

  return (
    <div className="auth-container">
      <h2 className="auth-title">Create Account</h2>

      <IOSInput placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <IOSInput type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />

      <IOSButton text="Register" onClick={handleRegister} />

      {message && <p className="auth-message">{message}</p>}
    </div>
  );
}
