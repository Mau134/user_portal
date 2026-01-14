<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(200);
  exit;
}

require_once __DIR__ . "/../config/db.php";

$raw = file_get_contents("php://input");
$data = json_decode($raw, true);

if ($data === null) {
  echo json_encode([
    "success" => false,
    "message" => "Invalid JSON input"
  ]);
  exit;
}

$email = $data['email'] ?? '';
$password = $data['password'] ?? '';
$selectedRole = $data['role'] ?? '';

if ($email === '' || $password === '' || $selectedRole === '') {
  echo json_encode([
    "success" => false,
    "message" => "Missing fields"
  ]);
  exit;
}

$stmt = $conn->prepare(
  "SELECT id, password, role FROM users WHERE email = ? LIMIT 1"
);

if (!$stmt) {
  echo json_encode([
    "success" => false,
    "message" => "SQL prepare failed: " . $conn->error
  ]);
  exit;
}

$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
  echo json_encode([
    "success" => false,
    "message" => "User not found"
  ]);
  exit;
}

$user = $result->fetch_assoc();

if (!password_verify($password, $user['password'])) {
  echo json_encode([
    "success" => false,
    "message" => "Incorrect password"
  ]);
  exit;
}

if ($user['role'] !== $selectedRole) {
  echo json_encode([
    "success" => false,
    "message" => "Role mismatch. Select correct role."
  ]);
  exit;
}

echo json_encode([
  "success" => true,
  "user_id" => $user['id'],
  "role" => $user['role']
]);
