<?php
require '../utils/auth.php';
require_login();
header("Content-Type: application/json");
require '../config/database.php';

$data = json_decode(file_get_contents('php://input'), true);

if ($data && isset($data['id']) && isset($data['company']) && isset($data['role'])) {
    $sql = "UPDATE experiences 
            SET company = :company, role = :role, tech_stack = :tech_stack, start_date = :start_date, end_date = :end_date 
            WHERE id = :id";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':company' => $data['company'],
        ':role' => $data['role'],
        ':tech_stack' => $data['tech_stack'] ?? '',
        ':start_date' => $data['start_date'] ?: null,
        ':end_date' => $data['end_date'] ?: null,
        ':id' => $data['id']
    ]);

    $pdo->query("UPDATE profile SET last_updated = CURRENT_TIMESTAMP");
    echo json_encode(["success" => true]);
} else {
    http_response_code(400);
    echo json_encode(["error" => "Missing data"]);
}
?>