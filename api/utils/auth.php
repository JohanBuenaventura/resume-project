<?php
session_start();

function require_login() {
    if (!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
        if (isset($_SERVER['HTTP_ACCEPT']) && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false) {
            http_response_code(401);
            echo json_encode(["error" => "Unauthorized access."]);
            exit;
        }
        header("Location: ../cms/login.php");
        exit;
    }
}
?>