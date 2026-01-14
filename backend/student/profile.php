<?php
include "../headers.php";
include "../config/db.php";

$data = json_decode(file_get_contents("php://input"), true);
$email = $data['email'];

$sql = "
SELECT users.id AS user_id,
       students.id AS student_id,
       users.email,
       students.full_name,
       students.reg_number
FROM users
JOIN students ON users.id = students.user_id
WHERE users.email = ?
";

$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $email);
$stmt->execute();

$result = $stmt->get_result();
echo json_encode($result->fetch_assoc());
?>