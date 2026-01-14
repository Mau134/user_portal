import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const studentId = localStorage.getItem("user_id");
  const role = localStorage.getItem("role");

  const [courses, setCourses] = useState([]);
  const [grades, setGrades] = useState([]);

  useEffect(() => {
    if (role !== "student") navigate("/login");
    fetchCourses();
    fetchGrades();
  }, []);

async function fetchCourses() {
  const res = await fetch(
    "http://localhost/user_portal/backend/student/courses.php",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        student_id: Number(localStorage.getItem("user_id"))
      })
    }
  );

  const data = await res.json();
  console.log("Courses response:", data);

  if (data.success) {
    setCourses(data.courses);
  }
}

async function fetchGrades() {
  const res = await fetch(
    "http://localhost/user_portal/backend/student/grades.php",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        student_id: Number(localStorage.getItem("user_id"))
      })
    }
  );

  const data = await res.json();
  console.log("Grades data:", data);

  if (data.success) {
    setGrades(data.grades);
  }
}

  function logout() {
    localStorage.clear();
    window.location.href = "/login";
  }

  return (
    <div className="dashboard">
      <h2>Student Dashboard</h2>
      <p className="sub">Student ID: {studentId}</p>

      <div className="grid">
<div className="card">
  <h3>My Courses</h3>

  {courses.length === 0 && <p>No courses enrolled yet</p>}

  {courses.map(course => (
    <div key={course.course_id} className="list-item">
      {course.course_name}
    </div>
  ))}
</div>



       <div className="card">
  <h3>My Grades</h3>

  {grades.length === 0 && <p>No grades available</p>}

  {grades.map((g, i) => (
    <div key={i} className="list-item">
      {g.course_name}
      <strong style={{ float: "right" }}>{g.grade}</strong>
    </div>
  ))}
</div>

      </div>

      <button className="logout" onClick={logout}>Logout</button>
    </div>
  );
}
