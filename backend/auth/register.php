<?php
include "../headers.php";
include "../config/db.php";

$data = json_decode(file_get_contents("php://input"), true);

$email = $data['email'];
$password = password_hash($data['password'], PASSWORD_DEFAULT);
$fullName = $data['full_name'] ?? "Student";

$stmt = $conn->prepare(
  "INSERT INTO users (email, password) VALUES (?, ?)"
);
$stmt->bind_param("ss", $email, $password);

if (!$stmt->execute()) {
    echo json_encode(["error" => "User already exists"]);
    exit;
}

$userId = $conn->insert_id;

$stmt2 = $conn->prepare(
  "INSERT INTO students (user_id, full_name) VALUES (?, ?)"
);
$stmt2->bind_param("is", $userId, $fullName);
$stmt2->execute();

echo json_encode(["success" => true]);
?>