<?php
// Shared API helpers.
// ASSUMPTION: config/database.php creates a PDO object named $pdo. If yours is named differently, fix it here only.
require_once __DIR__ . '/../config/database.php';

header('Content-Type: application/json');

function json_out($data, int $code = 200): void {
    http_response_code($code);
    echo json_encode($data);
    exit;
}

// Uses the same session flag your login sets: $_SESSION['admin_logged_in']
function require_admin(): void {
    if (session_status() === PHP_SESSION_NONE) session_start();
    if (empty($_SESSION['admin_logged_in'])) json_out(['error' => 'Unauthorized'], 401);
}

function json_body(): array {
    $d = json_decode(file_get_contents('php://input'), true);
    return is_array($d) ? $d : [];
}

// Any content change bumps this, which is what triggers the SSE live update
function touch_profile(PDO $pdo): void {
    $pdo->exec('UPDATE profile SET last_updated = CURRENT_TIMESTAMP');
}