<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(200);
  exit;
  
}require __DIR__ . "/../config/db.php";

$raw = file_get_contents("php://input");
$data = json_decode($raw, true);

if (!is_array($data)) {
  echo json_encode(["success" => false, "message" => "Invalid JSON"]);
  exit;
}

$student_id = (int)($data["student_id"] ?? 0);
$course_id  = (int)($data["course_id"] ?? 0);
$grade      = trim((string)($data["grade"] ?? ""));

if ($student_id <= 0 || $course_id <= 0 || $grade === "") {
  echo json_encode(["success" => false, "message" => "Missing fields"]);
  exit;
}


$check = $conn->prepare(
  "SELECT 1 FROM grades WHERE student_id = ? AND course_id = ? LIMIT 1"
);

if (!$check) {
  echo json_encode(["success" => false, "message" => "Prepare failed: " . $conn->error]);
  exit;
}

$check->bind_param("ii", $student_id, $course_id);
$check->execute();
$res = $check->get_result();

if ($res && $res->num_rows > 0) {
  // update existing grade
  $stmt = $conn->prepare(
    "UPDATE grades SET grade = ? WHERE student_id = ? AND course_id = ?"
  );
  if (!$stmt) {
    echo json_encode(["success" => false, "message" => "Prepare failed: " . $conn->error]);
    exit;
  }
  $stmt->bind_param("sii", $grade, $student_id, $course_id);
} else {
  // insert new grade
  $stmt = $conn->prepare(
    "INSERT INTO grades (student_id, course_id, grade) VALUES (?, ?, ?)"
  );
  if (!$stmt) {
    echo json_encode(["success" => false, "message" => "Prepare failed: " . $conn->error]);
    exit;
  }
  $stmt->bind_param("iis", $student_id, $course_id, $grade);
}

if ($stmt->execute()) {
  echo json_encode(["success" => true]);
} else {
  echo json_encode(["success" => false, "message" => "Execute failed: " . $stmt->error]);
}
