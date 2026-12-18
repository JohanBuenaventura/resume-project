<?php
/**
 * Database configuration template.
 * Copy this file to `api/config/database.php` and fill in your environment credentials.
 *
 * Local XAMPP example:
 *   $host = '127.0.0.1';
 *   $db   = 'resume_project';
 *   $user = 'root';
 *   $pass = '';
 *
 * InfinityFree example:
 *   $host = 'sqlXXX.infinityfree.com';
 *   $db   = 'if0_XXXXXXXX_resume';
 *   $user = 'if0_XXXXXXXX';
 *   $pass = 'your_vpanel_password';
 */
$host = '127.0.0.1';
$db   = 'resume_project';
$user = 'root';
$pass = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8mb4", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("Database connection failed: " . $e->getMessage());
}
?>
