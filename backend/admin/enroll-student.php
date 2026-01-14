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
  
}
require __DIR__ . "/../config/db.php";

$raw = file_get_contents("php://input");
$data = json_decode($raw, true);

if (!is_array($data)) {
  echo json_encode(["success" => false, "message" => "Invalid JSON"]);
  exit;
}

$student_id = (int)($data["student_id"] ?? 0);
$course_id  = (int)($data["course_id"] ?? 0);

if ($student_id <= 0 || $course_id <= 0) {
  echo json_encode(["success" => false, "message" => "Invalid IDs"]);
  exit;
}


$sql = "
INSERT INTO enrollments (student_id, course_id)
VALUES (?, ?)
ON DUPLICATE KEY UPDATE course_id = course_id
";

$stmt = $conn->prepare($sql);

if (!$stmt) {
  echo json_encode(["success" => false, "message" => "Prepare failed: " . $conn->error]);
  exit;
}

$stmt->bind_param("ii", $student_id, $course_id);

if ($stmt->execute()) {
  echo json_encode(["success" => true, "message" => "Enrollment saved"]); 
} else {
  echo json_encode(["success" => false, "message" => "Execute failed: " . $stmt->error]);
}
