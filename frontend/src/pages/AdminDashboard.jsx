import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const [courseName, setCourseName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [courseId, setCourseId] = useState("");
  const [grade, setGrade] = useState("");

  useEffect(() => {
    if (role !== "admin") navigate("/login");
  }, []);

  async function addCourse() {
    await fetch("http://localhost/user_portal/backend/admin/add-course.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },   
      body: JSON.stringify({ course_name: courseName })
    });

    alert("Course added");
    setCourseName("");
  }


async function enrollStudent() {
  try {
    const res = await fetch(
      "http://localhost/user_portal/backend/admin/enroll-student.php",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_id: Number(studentId),
          course_id: Number(courseId)
        })
      }
    );

    const text = await res.text();
    console.log("RAW enroll response:", text);

    const data = JSON.parse(text);

    if (!data.success) {
      alert(data.message || "Enrollment failed");
      return;
    }

    alert(data.message || "Student enrolled successfully ✅");
  } catch (err) {
    console.error(err);
    alert("Server error while enrolling student");
  }
}
async function assignGrade() {
  try {
    const res = await fetch(
      "http://localhost/user_portal/backend/admin/assign-grade.php",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_id: Number(studentId),
          course_id: Number(courseId),
          grade
        })
      }
    );

    const data = await res.json();
    console.log("Grade response:", data);

    if (!data.success) {
      alert(data.message || "Grade assignment failed");
      return;
    }

    alert("Grade saved successfully ✅");
  } catch (err) {
    console.error(err);
    alert("Server error while assigning grade");
  }
}

  function logout() {
    localStorage.clear();
    window.location.href = "/login";
  }

  return (
    <div className="dashboard">
      <h2>Lecturer Dashboard</h2>

      <div className="grid">
        <div className="card">
          <h3>Create Course</h3>
          <input
            placeholder="Course name"
            value={courseName}
            onChange={e => setCourseName(e.target.value)}
          />
          <button onClick={addCourse}>Add Course</button>
        </div>

        <div className="card">
          <h3>Enroll Student</h3>
          <input placeholder="Student ID" onChange={e => setStudentId(e.target.value)} />
          <input placeholder="Course ID" onChange={e => setCourseId(e.target.value)} />
          <button onClick={enrollStudent}>Enroll</button>
        </div>

        <div className="card">
          <h3>Assign Grade</h3>
          <input placeholder="Student ID" onChange={e => setStudentId(e.target.value)} />
          <input placeholder="Course ID" onChange={e => setCourseId(e.target.value)} />
          <input placeholder="Grade" onChange={e => setGrade(e.target.value)} />
          <button onClick={assignGrade}>Save Grade</button>
        </div>
      </div>

      <button className="logout" onClick={logout}>Logout</button>
    </div>
  );
}
