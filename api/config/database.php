<?php
$host = '127.0.0.1';
$db   = 'resume_project'; 
$user = 'root';
$pass = '';

try {
    // This is the $pdo variable that your other files are looking for!
    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("Database connection failed: " . $e->getMessage());
}
?>