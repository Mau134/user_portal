<?php
include "../headers.php";
include "../config/db.php";

$data = json_decode(file_get_contents("php://input"), true);
$name = $data['course_name'];

$stmt = $conn->prepare("INSERT INTO courses (course_name) VALUES (?)");
$stmt->bind_param("s", $name);
$stmt->execute();

echo json_encode(["success" => true]);
?>