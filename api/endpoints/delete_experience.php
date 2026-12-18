<?php
require '../utils/auth.php';
require_login(); // Secures the endpoint

header("Content-Type: application/json");
require '../config/database.php';

$data = json_decode(file_get_contents('php://input'), true);

if ($data && isset($data['id'])) {
    $stmt = $pdo->prepare("DELETE FROM experiences WHERE id = :id");
    $stmt->execute([':id' => $data['id']]);

    // Touch the profile table to trigger the SSE live reload
    $pdo->query("UPDATE profile SET last_updated = CURRENT_TIMESTAMP");

    echo json_encode(["success" => true]);
} else {
    http_response_code(400);
    echo json_encode(["error" => "Missing ID payload"]);
}
?>