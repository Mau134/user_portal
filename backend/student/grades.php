<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(200);
  exit;
  
}
require __DIR__ . "/../config/db.php";

$data = json_decode(file_get_contents("php://input"), true);

if (!is_array($data)) {
  echo json_encode(["success" => false, "message" => "Invalid JSON"]);
  exit;
}

$studentId = (int)($data['student_id'] ?? 0);

if ($studentId <= 0) {
  echo json_encode(["success" => false, "message" => "Invalid student ID"]);
  exit;
}

$sql = "
SELECT c.course_name, g.grade
FROM grades g
JOIN courses c ON g.course_id = c.course_id
WHERE g.student_id = ?
";

$stmt = $conn->prepare($sql);

if (!$stmt) {
  echo json_encode(["success" => false, "message" => $conn->error]);
  exit;
}

$stmt->bind_param("i", $studentId);
$stmt->execute();

$result = $stmt->get_result();

$grades = [];
while ($row = $result->fetch_assoc()) {
  $grades[] = $row;
}

echo json_encode([
  "success" => true,
  "grades" => $grades
]);
