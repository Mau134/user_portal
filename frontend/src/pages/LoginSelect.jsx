import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

export default function LoginSelect() {
  const navigate = useNavigate();

  return (
    <div className="auth-container">
      <div className="logo">
        <img src="../src/assets/unima.png" alt="School Logo" />
        <h2>School Portal</h2>
      </div>

<div className="role-grid">
  <div
    className="role-card"
    onClick={() => navigate("/login/student")}
  >
    <img
      src="../src/assets/student.png"
      alt="Student Login"
      className="role-img"
    />
    <h3>Student</h3>
  </div>

  <div
    className="role-card"
    onClick={() => navigate("/login/lecturer")}
  >
    <img
      src="../src/assets/Lecturer.png"
      alt="Lecturer Login"
      className="role-img"
    />
    <h3>Lecturer</h3>
  </div>
</div>

    </div>
  );
}
